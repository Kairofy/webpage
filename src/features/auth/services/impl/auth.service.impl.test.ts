import { beforeEach, describe, expect, it, vi } from "vitest"
import { ApiError } from "@/shared/lib/api/errors"
import { apiClient } from "@/shared/lib/api/client"
import { AuthServiceImpl } from "./auth.service.impl"

describe("AuthServiceImpl", () => {
  const service = new AuthServiceImpl()

  beforeEach(() => {
    vi.restoreAllMocks()
  })

  it("gets the current session", async () => {
    const get = vi.spyOn(apiClient, "get").mockResolvedValueOnce({ userId: "user-1" })

    await expect(service.getSession()).resolves.toEqual({ userId: "user-1" })
    expect(get).toHaveBeenCalledWith("/auth/me")
  })

  it("logs in with credentials payload", async () => {
    const payload = { email: "user@example.com", password: "secret" }
    const response = {
      user: { nickname: "ana", display_name: "Ana", avatar_url: "https://example.com/a.png" },
    }
    const post = vi.spyOn(apiClient, "post").mockResolvedValueOnce(response)

    await expect(service.login(payload)).resolves.toEqual(response)
    expect(post).toHaveBeenCalledWith("/auth/login", payload)
  })

  it("normalizes an empty login response to an empty object", async () => {
    vi.spyOn(apiClient, "post").mockResolvedValueOnce(undefined)

    await expect(
      service.login({ email: "user@example.com", password: "secret" }),
    ).resolves.toEqual({})
  })

  it("logs out", async () => {
    const post = vi.spyOn(apiClient, "post").mockResolvedValueOnce(undefined)

    await expect(service.logout()).resolves.toBeUndefined()
    expect(post).toHaveBeenCalledWith("/auth/logout")
  })

  it("registers a user", async () => {
    const payload = { email: "user@example.com", password: "secret", nickname: "ana" }
    const response = { message: "registered" }
    const post = vi.spyOn(apiClient, "post").mockResolvedValueOnce(response)

    await expect(service.register(payload)).resolves.toEqual(response)
    expect(post).toHaveBeenCalledWith("/auth/register", payload)
  })

  it("verifies an otp", async () => {
    const payload = { otp: "123456" }
    const post = vi.spyOn(apiClient, "post").mockResolvedValueOnce(undefined)

    await expect(service.verifyOtp(payload)).resolves.toBeUndefined()
    expect(post).toHaveBeenCalledWith("/auth/register/verify", payload)
  })

  it("resends an otp", async () => {
    const response = { message: "sent" }
    const post = vi.spyOn(apiClient, "post").mockResolvedValueOnce(response)

    await expect(service.resendOtp()).resolves.toEqual(response)
    expect(post).toHaveBeenCalledWith("/auth/register/resend")
  })

  it("propagates ApiError", async () => {
    const error = new ApiError(401, null)
    vi.spyOn(apiClient, "get").mockRejectedValueOnce(error)

    await expect(service.getSession()).rejects.toBe(error)
  })
})
