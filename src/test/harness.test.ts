import { HttpResponse, http } from 'msw'
import { describe, expect, it } from 'vitest'
import { server } from './msw/server'

describe('test harness', () => {
  it('runs in jsdom with jest-dom matchers', () => {
    const el = document.createElement('div')
    document.body.append(el)
    expect(el).toBeInTheDocument()
  })

  it('intercepts fetch through MSW handlers', async () => {
    server.use(http.get('http://probe.invalid/ping', () => HttpResponse.json({ ok: true })))
    const res = await fetch('http://probe.invalid/ping')
    expect(res.status).toBe(200)
    await expect(res.json()).resolves.toEqual({ ok: true })
  })

  it('drops handlers between tests', async () => {
    await expect(fetch('http://probe.invalid/ping')).rejects.toBeTruthy()
  })
})
