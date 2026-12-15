import { MutationCache, QueryCache, QueryClient } from '@tanstack/react-query'
import type { ApiError } from '@/shared/lib/api/errors'

function redirectToLoginOnUnauthorized(error: unknown) {
  const apiError = error as ApiError
  if (apiError?.status === 401) {
    if (typeof window !== 'undefined' && !window.location.pathname.startsWith('/login')) {
      window.location.href = '/login'
    }
  }
}

export function createQueryClient() {
  return new QueryClient({
    defaultOptions: {
      queries: {
        staleTime: 60_000,
        gcTime: 5 * 60_000,
        refetchOnWindowFocus: false,
        retry: (failureCount, error) => {
          const apiError = error as ApiError
          if (apiError?.status === 401) return false
          return failureCount < 1
        },
      },
    },
    queryCache: new QueryCache({
      onError: redirectToLoginOnUnauthorized,
    }),
    mutationCache: new MutationCache({
      onError: redirectToLoginOnUnauthorized,
    }),
  })
}
