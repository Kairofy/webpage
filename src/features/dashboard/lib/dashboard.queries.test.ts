import { describe, expect, it, vi } from "vitest"
import { dashboardService } from "../services/dashboard.binding"
import { dashboardKeys, dashboardQuery } from "./dashboard.queries"

describe("dashboard queries", () => {
  it("uses the dashboard key and stale time", () => {
    const query = dashboardQuery()

    expect(query.queryKey).toEqual(dashboardKeys.all())
    expect(query.queryKey).toEqual(["dashboard"])
    expect(query.staleTime).toBe(5 * 60 * 1000)
  })

  it("loads the summary through the dashboard service", async () => {
    const summary = { nickname: "ana", avatarUrl: null }
    const getSummary = vi.spyOn(dashboardService, "getSummary").mockResolvedValueOnce(summary)
    const query = dashboardQuery()

    await expect((query.queryFn as () => Promise<unknown>)()).resolves.toEqual(summary)
    expect(getSummary).toHaveBeenCalledTimes(1)
  })
})
