import { beforeEach, describe, expect, it, vi } from "vitest"
import { ApiError } from "@/shared/lib/api/errors"
import { apiClient } from "@/shared/lib/api/client"
import type { PlanCardApi } from "../../dto/plan-card.dto"
import { PlansServiceImpl } from "./plans.service.impl"

const plan: PlanCardApi = {
  id: "plan-1",
  title: "Plan",
  duration_days: 2,
  budget_total: 100000,
  budget_currency: "COP",
  created_at: "2026-01-01T00:00:00Z",
}

describe("PlansServiceImpl", () => {
  const service = new PlansServiceImpl()

  beforeEach(() => {
    vi.restoreAllMocks()
  })

  it("gets a page of plans with pagination params", async () => {
    const get = vi.spyOn(apiClient, "get").mockResolvedValueOnce([plan])

    await expect(service.getAll({ limit: 2, offset: 4 })).resolves.toEqual([plan])
    expect(get).toHaveBeenCalledWith("/chat/plans", {
      params: { limit: 2, offset: 4 },
    })
  })

  it("uses default pagination params", async () => {
    const get = vi.spyOn(apiClient, "get").mockResolvedValueOnce([])

    await expect(service.getAll()).resolves.toEqual([])
    expect(get).toHaveBeenCalledWith("/chat/plans", {
      params: { limit: 6, offset: 0 },
    })
  })

  it("unwraps a data payload", async () => {
    vi.spyOn(apiClient, "get").mockResolvedValueOnce({ data: [plan] })

    await expect(service.getAll()).resolves.toEqual([plan])
  })

  it("propagates ApiError", async () => {
    const error = new ApiError(500, null)
    vi.spyOn(apiClient, "get").mockRejectedValueOnce(error)

    await expect(service.getAll()).rejects.toBe(error)
  })

  it("saves a plan", async () => {
    const patch = vi.spyOn(apiClient, "patch").mockResolvedValueOnce(undefined)

    await service.save("plan-1")

    expect(patch).toHaveBeenCalledWith("/chat/plans/plan-1/persist")
  })
})
