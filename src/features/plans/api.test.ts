import { HttpResponse, http } from 'msw'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { server } from '../../test/msw/server'

describe('listPlans', () => {
  afterEach(() => {
    vi.unstubAllEnvs()
    vi.resetModules()
  })

  it('requests plans with pagination and returns the array payload', async () => {
    vi.stubEnv('VITE_API_URL', 'http://localhost:3000/api')
    vi.resetModules()

    let requestUrl = ''
    server.use(
      http.get('http://localhost:3000/api/chat/plans', ({ request }) => {
        requestUrl = request.url
        return HttpResponse.json([
          {
            id: 'plan-1',
            title: 'Plan',
            duration_days: 2,
            budget_total: 100000,
            budget_currency: 'COP',
            created_at: '2026-01-01T00:00:00Z',
          },
        ])
      }),
    )

    const { listPlans } = await import('./api')
    const plans = await listPlans({ limit: 2, offset: 4 })

    expect(requestUrl).toContain('limit=2')
    expect(requestUrl).toContain('offset=4')
    expect(plans).toHaveLength(1)
    expect(plans[0].id).toBe('plan-1')
  })
})
