import { afterEach, beforeEach, describe, expect, it, vi } from "vitest"
import { ApiClient } from "@/shared/lib/api/client"
import {
  ApiError,
  AuthenticationError,
  NotFoundError,
  ServerError,
  ValidationError,
} from "@/shared/lib/api/errors"

const baseUrl = "http://localhost:3000/api"
const client = new ApiClient({ baseUrl })

describe("ApiClient", () => {
  let fetchSpy: ReturnType<typeof vi.spyOn>

  beforeEach(() => {
    fetchSpy = vi.spyOn(globalThis, "fetch")
  })

  afterEach(() => {
    vi.restoreAllMocks()
  })

  it("translates a 404 problem response to NotFoundError", async () => {
    const problem = {
      type: "https://api.kairofy.com/problems/not-found",
      title: "Not Found",
      status: 404,
      detail: "Plan no encontrado",
      instance: "/chat/plans/1",
    }
    fetchSpy.mockResolvedValue(
      new Response(JSON.stringify(problem), {
        status: 404,
        statusText: "Not Found",
        headers: { "Content-Type": "application/problem+json" },
      }),
    )

    const error = await client.get("/chat/plans/1").catch((caught: unknown) => caught)

    expect(error).toBeInstanceOf(NotFoundError)
    expect((error as ApiError).status).toBe(404)
    expect((error as ApiError).problem).toEqual(problem)
    expect((error as ApiError).isMissing()).toBe(true)
  })

  it("ignores non-standard and invalid standard members", async () => {
    fetchSpy.mockResolvedValue(
      new Response(
        JSON.stringify({
          type: 123,
          title: "Bad Request",
          status: "400",
          detail: ["invalid"],
          instance: null,
          trace_id: "ignored",
        }),
        { status: 400, statusText: "Bad Request" },
      ),
    )

    const error = await client.get("/auth/me").catch((caught: unknown) => caught)

    expect(error).toBeInstanceOf(ApiError)
    expect((error as ApiError).problem).toEqual({
      type: "about:blank",
      title: "Bad Request",
    })
  })

  it("maps 401 responses to AuthenticationError", async () => {
    fetchSpy.mockResolvedValue(
      new Response(JSON.stringify({ title: "Unauthorized", status: 401 }), {
        status: 401,
        statusText: "Unauthorized",
        headers: { "Content-Type": "application/problem+json" },
      }),
    )

    const error = await client.get("/auth/me").catch((caught: unknown) => caught)

    expect(error).toBeInstanceOf(AuthenticationError)
    expect((error as AuthenticationError).status).toBe(401)
    expect((error as AuthenticationError).problem?.title).toBe("Unauthorized")
  })

  it("maps 422 to ValidationError, 500 to ServerError and other 4xx to ApiError", async () => {
    fetchSpy
      .mockResolvedValueOnce(new Response("", { status: 422, statusText: "Unprocessable Entity" }))
      .mockResolvedValueOnce(new Response("", { status: 500, statusText: "Internal Server Error" }))
      .mockResolvedValueOnce(new Response("", { status: 400, statusText: "Bad Request" }))

    const validation = await client.post("/auth/register", {}).catch((caught: unknown) => caught)
    const server = await client.get("/users/dashboard").catch((caught: unknown) => caught)
    const badRequest = await client.get("/auth/me").catch((caught: unknown) => caught)

    expect(validation).toBeInstanceOf(ValidationError)
    expect(server).toBeInstanceOf(ServerError)
    expect((server as ApiError).status).toBe(500)
    expect(badRequest).toBeInstanceOf(ApiError)
    expect(badRequest).not.toBeInstanceOf(ValidationError)
    expect(badRequest).not.toBeInstanceOf(ServerError)
  })

  it("leaves problem null when the error body is not a problem JSON object", async () => {
    fetchSpy.mockResolvedValue(
      new Response("Not Found", { status: 404, statusText: "Not Found" }),
    )

    const error = await client.get("/unknown").catch((caught: unknown) => caught)

    expect(error).toBeInstanceOf(NotFoundError)
    expect((error as ApiError).problem).toBeNull()
  })

  it("translates network failures to a generic ApiError without HTTP status", async () => {
    fetchSpy.mockRejectedValue(new TypeError("Failed to fetch"))

    const error = await client.get("/auth/me").catch((caught: unknown) => caught)

    expect(error).toBeInstanceOf(ApiError)
    expect(error).not.toBeInstanceOf(NotFoundError)
    expect((error as ApiError).status).toBeNull()
    expect((error as ApiError).isMissing()).toBe(false)
  })

  it("returns undefined for 204 No Content", async () => {
    fetchSpy.mockResolvedValue(new Response(null, { status: 204 }))

    const result = await client.del("/auth/logout")

    expect(result).toBeUndefined()
  })

  it("appends query params and skips undefined values", async () => {
    fetchSpy.mockResolvedValue(
      new Response(JSON.stringify({ ok: true }), {
        status: 200,
        headers: { "Content-Type": "application/json" },
      }),
    )

    await client.get("/chat/conversations", {
      params: { limit: 5, order: "desc", cursor: undefined },
    })

    const [url, options] = fetchSpy.mock.calls[0] as [string, RequestInit]
    expect(url).toBe(`${baseUrl}/chat/conversations?limit=5&order=desc`)
    expect(options.credentials).toBe("include")
    expect(options.method).toBe("GET")
  })

  it("serializes JSON bodies and uses PATCH/POST methods", async () => {
    fetchSpy
      .mockResolvedValueOnce(
        new Response(JSON.stringify({ id: "conversation-1" }), {
          status: 201,
          headers: { "Content-Type": "application/json" },
        }),
      )
      .mockResolvedValueOnce(
        new Response(null, {
          status: 204,
        }),
      )

    await client.post("/chat/conversations", { content: "Hola" })
    await client.patch("/chat/plans/plan-1/persist")

    const [postUrl, postOptions] = fetchSpy.mock.calls[0] as [string, RequestInit]
    const [patchUrl, patchOptions] = fetchSpy.mock.calls[1] as [string, RequestInit]

    expect(postUrl).toBe(`${baseUrl}/chat/conversations`)
    expect(postOptions.method).toBe("POST")
    expect(postOptions.body).toBe(JSON.stringify({ content: "Hola" }))
    expect((postOptions.headers as Record<string, string>)["Content-Type"]).toBe(
      "application/json",
    )
    expect(patchUrl).toBe(`${baseUrl}/chat/plans/plan-1/persist`)
    expect(patchOptions.method).toBe("PATCH")
    expect(patchOptions.body).toBeUndefined()
  })

  it("rejects without calling fetch when base URL is empty", async () => {
    const unconfigured = new ApiClient({ baseUrl: "" })

    const error = await unconfigured.get("/auth/me").catch((caught: unknown) => caught)

    expect(error).toBeInstanceOf(ApiError)
    expect((error as ApiError).status).toBeNull()
    expect(fetchSpy).not.toHaveBeenCalled()
  })

  it("returns plain text when the success response is not JSON", async () => {
    fetchSpy.mockResolvedValue(
      new Response("ok", {
        status: 200,
        headers: { "Content-Type": "text/plain" },
      }),
    )

    const result = await client.get<string>("/health")

    expect(result).toBe("ok")
  })
})
