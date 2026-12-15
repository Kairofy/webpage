import { describe, expect, it } from "vitest"
import { ApiError, NotFoundError } from "@/shared/lib/api/errors"
import { isAuthenticationError } from "./auth.guard"

describe("isAuthenticationError", () => {
  it("recognizes 401 and 404 ApiErrors", () => {
    expect(isAuthenticationError(new ApiError(401, null))).toBe(true)
    expect(isAuthenticationError(new NotFoundError(null))).toBe(true)
  })

  it("rejects other errors", () => {
    expect(isAuthenticationError(new ApiError(500, null))).toBe(false)
    expect(isAuthenticationError(new ApiError(null, null))).toBe(false)
    expect(isAuthenticationError(new Error("boom"))).toBe(false)
    expect(isAuthenticationError(null)).toBe(false)
  })
})
