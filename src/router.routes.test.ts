import { QueryClient } from '@tanstack/react-query'
import { createMemoryHistory, createRouter } from '@tanstack/react-router'
import { describe, expect, it } from 'vitest'
import { routeTree } from './routeTree.gen'

const cases: Array<[string, string, Record<string, string>?]> = [
  ['/', '/'],
  ['/login', '/login'],
  ['/register', '/register'],
  ['/chat', '/_protected/chat/'],
  ['/chat/abc', '/_protected/chat/$id', { id: 'abc' }],
  ['/dashboard', '/_protected/dashboard/'],
  ['/dashboard/planes', '/_protected/dashboard/planes'],
  ['/dashboard/recomendados', '/_protected/dashboard/recomendados'],
  ['/dashboard/ajustes', '/_protected/dashboard/ajustes'],
  ['/unknown', '/$'],
  ['/unknown/nested/path', '/$'],
]

describe('file-based route parity', () => {
  for (const [pathname, expectedRouteId, expectedParams] of cases) {
    it(`matches ${pathname}`, async () => {
      const router = createRouter({
        routeTree,
        history: createMemoryHistory({ initialEntries: [pathname] }),
        context: { queryClient: new QueryClient() },
      })
      await router.load()
      const leaf = router.state.matches.at(-1)
      expect(leaf?.routeId).toBe(expectedRouteId)
      if (expectedParams) {
        const params = leaf?.params as Record<string, string> | undefined
        for (const [key, value] of Object.entries(expectedParams)) {
          expect(params?.[key]).toBe(value)
        }
      }
    })
  }
})
