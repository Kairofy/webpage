import { useQuery } from '@tanstack/react-query'
import type { DashboardSummary } from '../types'
import type { ApiError } from '@/shared/lib/api/errors'

const API_URL = import.meta.env.VITE_API_URL

async function fetchDashboard(): Promise<DashboardSummary> {
  const response = await fetch(`${API_URL}/users/dashboard`, {
    credentials: 'include',
  })

  if (!response.ok) {
    const isJson = response.headers.get('content-type')?.includes('application/json')
    const data = isJson ? await response.json() : null
    throw { ...(data || {}), status: response.status }
  }

  const data = await response.json()

  return {
    nickname: data.nickname ?? data.display_name ?? 'Viajero',
    avatarUrl: data.avatar_url ?? data.avatarUrl ?? null,
  }
}

export function useDashboard() {
  return useQuery<DashboardSummary, ApiError>({
    queryKey: ['dashboard'],
    queryFn: fetchDashboard,
    staleTime: 5 * 60 * 1000,
  })
}
