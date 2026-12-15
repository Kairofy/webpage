import { createRouter } from '@tanstack/react-router'
import { LoadError } from '@/shared/components/organisms/LoadError'
import { PageSkeleton } from '@/shared/components/organisms/PageSkeleton'
import { createQueryClient } from './queryClient'
import { routeTree } from './routeTree.gen'

declare module '@tanstack/history' {
  interface HistoryState {
    initialMessage?: string
  }
}

export function getRouter() {
  const queryClient = createQueryClient()
  const router = createRouter({
    routeTree,
    context: { queryClient },
    scrollRestoration: true,
    defaultPreload: 'intent',
    defaultPreloadStaleTime: 30_000,
    defaultPendingComponent: PageSkeleton,
    defaultPendingMs: 200,
    defaultPendingMinMs: 400,
    defaultErrorComponent: () => <LoadError />,
  })

  return router
}
