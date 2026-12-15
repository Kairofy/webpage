import { HttpResponse, http } from 'msw'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { server } from '../../test/msw/server'

describe('listPlans defaults and error path', () => {
  afterEach(() => {
    vi.unstubAllEnvs()
    vi.resetModules()
  })

  it('uses limit=6 and offset=0 when called without params', async () => {
    vi.stubEnv('VITE_API_URL', 'http://localhost:3000/api')
    vi.resetModules()
    let requestUrl = ''
    server.use(
      http.get('http://localhost:3000/api/chat/plans', ({ request }) => {
        requestUrl = request.url
        return HttpResponse.json([])
      }),
    )
    const { listPlans } = await import('./api')
    await expect(listPlans()).resolves.toEqual([])
    expect(requestUrl).toContain('limit=6')
    expect(requestUrl).toContain('offset=0')
  })

  it('rejects with status and body when the BFF returns an error', async () => {
    vi.stubEnv('VITE_API_URL', 'http://localhost:3000/api')
    vi.resetModules()
    server.use(
      http.get('http://localhost:3000/api/chat/plans', () =>
        HttpResponse.json({ detail: 'boom' }, { status: 500 }),
      ),
    )
    const { listPlans } = await import('./api')
    await expect(listPlans()).rejects.toMatchObject({ status: 500, detail: 'boom' })
  })
})
