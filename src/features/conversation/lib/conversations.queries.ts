import { queryOptions } from "@tanstack/react-query"
import { conversationsService } from "../services/conversations.binding"

export const conversationsKeys = {
  all: () => ["conversations"] as const,
  recent: (limit: number) => ["conversations", "recent", limit] as const,
}

export function recentConversationsQuery(limit = 5) {
  return queryOptions({
    queryKey: conversationsKeys.recent(limit),
    queryFn: () => conversationsService.getAll(limit),
    staleTime: 30 * 1000,
  })
}
