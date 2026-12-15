import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import type { ApiError } from '@/shared/lib/api/errors'
import type { ConversationApi } from '../dto/conversation.dto'
import { recentConversationsQuery, conversationsKeys } from '../lib/conversations.queries'
import { conversationsService } from '../services/conversations.binding'

export function useRecentConversations(limit = 5) {
  return useQuery(recentConversationsQuery(limit))
}

export function useCreateConversation() {
  const queryClient = useQueryClient()

  return useMutation<ConversationApi, ApiError, string>({
    mutationFn: (content) => conversationsService.create(content),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: conversationsKeys.all() })
    },
  })
}
