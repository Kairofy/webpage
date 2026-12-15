import { MutationCache, QueryCache, QueryClient } from '@tanstack/react-query'
import { AuthenticationError } from '@/shared/lib/api/errors'

function redirectToLoginOnUnauthorized(error: unknown) {
  if (error instanceof AuthenticationError) {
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
          if (error instanceof AuthenticationError) return false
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
