import { beforeEach, describe, expect, it, vi } from "vitest"
import { ApiError } from "@/shared/lib/api/errors"
import { apiClient } from "@/shared/lib/api/client"
import { DashboardServiceImpl } from "./dashboard.service.impl"

describe("DashboardServiceImpl", () => {
  const service = new DashboardServiceImpl()

  beforeEach(() => {
    vi.restoreAllMocks()
  })

  it("maps nickname and avatar from the dashboard response", async () => {
    const get = vi.spyOn(apiClient, "get").mockResolvedValueOnce({
      nickname: "ana",
      avatar_url: "https://example.com/a.png",
    })

    await expect(service.getSummary()).resolves.toEqual({
      nickname: "ana",
      avatarUrl: "https://example.com/a.png",
    })
    expect(get).toHaveBeenCalledWith("/users/dashboard")
  })

  it("falls back to display_name, avatarUrl and default nickname", async () => {
    vi.spyOn(apiClient, "get").mockResolvedValueOnce({
      display_name: "Ana",
      avatarUrl: "https://example.com/b.png",
    })

    await expect(service.getSummary()).resolves.toEqual({
      nickname: "Ana",
      avatarUrl: "https://example.com/b.png",
    })

    vi.spyOn(apiClient, "get").mockResolvedValueOnce({})

    await expect(service.getSummary()).resolves.toEqual({
      nickname: "Viajero",
      avatarUrl: null,
    })
  })

  it("propagates ApiError", async () => {
    const error = new ApiError(500, null)
    vi.spyOn(apiClient, "get").mockRejectedValueOnce(error)

    await expect(service.getSummary()).rejects.toBe(error)
  })
})
