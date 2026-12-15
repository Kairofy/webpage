import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { createConversation, listConversations } from '../api'
import type { ConversationApi } from '../types'
import type { ApiError } from '@/shared/lib/api/errors'

export function useRecentConversations(limit = 5) {
  return useQuery<{ data: ConversationApi[]; nextCursor?: string | null }, ApiError>({
    queryKey: ['conversations', 'recent', limit],
    queryFn: () => listConversations(limit),
    staleTime: 30 * 1000,
  })
}

export function useCreateConversation() {
  const queryClient = useQueryClient()

  return useMutation<ConversationApi, ApiError, string>({
    mutationFn: createConversation,
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ['conversations'] })
    },
  })
}
