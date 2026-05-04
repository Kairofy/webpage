import { useQuery } from '@tanstack/react-query'
import { listPlans } from '../api'
import type { PlanCardApi } from '../types'
import type { ApiError } from '../../auth/types'

export function usePlans(page: number, limit = 6) {
  const offset = page * limit

  return useQuery<PlanCardApi[], ApiError>({
    queryKey: ['plans', page, limit],
    queryFn: () => listPlans({ limit, offset }),
    staleTime: 60 * 1000,
    placeholderData: (prev) => prev,
  })
}
