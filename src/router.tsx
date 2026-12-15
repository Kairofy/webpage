import { createRouter } from '@tanstack/react-router'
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
  })

  return router
}
