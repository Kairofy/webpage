import { describe, expect, it, vi } from "vitest"
import { authService } from "../services/auth.binding"
import { authKeys, authSessionQuery } from "./auth.queries"

describe("auth queries", () => {
  it("uses the auth session key and disables retry", () => {
    const query = authSessionQuery()

    expect(query.queryKey).toEqual(authKeys.session())
    expect(query.queryKey).toEqual(["auth", "session"])
    expect(query.retry).toBe(false)
    expect(query.staleTime).toBe(5 * 60 * 1000)
  })

  it("loads the session through the auth service", async () => {
    const getSession = vi.spyOn(authService, "getSession").mockResolvedValueOnce({ userId: "user-1" })
    const query = authSessionQuery()

    await expect((query.queryFn as () => Promise<unknown>)()).resolves.toEqual({ userId: "user-1" })
    expect(getSession).toHaveBeenCalledTimes(1)
  })
})
