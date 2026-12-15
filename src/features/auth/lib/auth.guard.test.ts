import { describe, expect, it } from "vitest"
import { ApiError, AuthenticationError, NotFoundError } from "@/shared/lib/api/errors"
import { isAuthenticationError } from "./auth.guard"

describe("isAuthenticationError", () => {
  it("recognizes AuthenticationError", () => {
    expect(isAuthenticationError(new AuthenticationError(null))).toBe(true)
  })

  it("rejects other errors", () => {
    expect(isAuthenticationError(new NotFoundError(null))).toBe(false)
    expect(isAuthenticationError(new ApiError(500, null))).toBe(false)
    expect(isAuthenticationError(new ApiError(null, null))).toBe(false)
    expect(isAuthenticationError(new Error("boom"))).toBe(false)
    expect(isAuthenticationError(null)).toBe(false)
  })
})
