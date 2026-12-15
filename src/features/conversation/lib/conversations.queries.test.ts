import { describe, expect, it, vi } from "vitest"
import { conversationsService } from "../services/conversations.binding"
import { conversationsKeys, recentConversationsQuery } from "./conversations.queries"

describe("conversations queries", () => {
  it("builds a stable recent key and stale time", () => {
    const query = recentConversationsQuery(5)

    expect(query.queryKey).toEqual(conversationsKeys.recent(5))
    expect(query.queryKey).toEqual(["conversations", "recent", 5])
    expect(query.staleTime).toBe(30 * 1000)
  })

  it("loads recent conversations through the service", async () => {
    const response = { data: [] }
    const getAll = vi.spyOn(conversationsService, "getAll").mockResolvedValueOnce(response)
    const query = recentConversationsQuery(5)

    await expect((query.queryFn as () => Promise<unknown>)()).resolves.toEqual(response)
    expect(getAll).toHaveBeenCalledWith(5)
  })
})
