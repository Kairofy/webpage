import type { PlanCardApi } from './types'
import type { ApiError } from '../auth/types'

const API_URL = import.meta.env.VITE_API_URL

export type PlansQueryParams = {
  limit?: number
  offset?: number
}

export async function listPlans(params: PlansQueryParams = {}): Promise<PlanCardApi[]> {
  const { limit = 6, offset = 0 } = params
  const query = new URLSearchParams({
    limit: String(limit),
    offset: String(offset),
  }).toString()

  const response = await fetch(`${API_URL}/chat/plans?${query}`, {
    credentials: 'include',
  })

  const isJson = response.headers.get('content-type')?.includes('application/json')
  const data = isJson ? await response.json() : null

  if (!response.ok) {
    throw { ...(data || {}), status: response.status } as ApiError
  }

  // BFF returns array directly per openapi spec
  return Array.isArray(data) ? data : (data?.data ?? [])
}

export async function persistPlan(planId: string): Promise<void> {
  const response = await fetch(`${API_URL}/chat/plans/${planId}/persist`, {
    method: 'PATCH',
    credentials: 'include',
  })

  if (!response.ok) {
    const isJson = response.headers.get('content-type')?.includes('application/json')
    const data = isJson ? await response.json() : null
    throw { ...(data || {}), status: response.status } as ApiError
  }
}
