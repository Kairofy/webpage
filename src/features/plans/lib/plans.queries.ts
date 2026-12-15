import { keepPreviousData, queryOptions } from "@tanstack/react-query"
import { PLANS_PAGE_SIZE } from "../constants"
import type { PlansQueryParams } from "../dto/plans-query.dto"
import { plansService } from "../services/plans.binding"

export const plansKeys = {
  all: () => ["plans"] as const,
  getAll: (params: PlansQueryParams) => ["plans", "getAll", params] as const,
}

export function plansPageParams(page: number, limit = PLANS_PAGE_SIZE): PlansQueryParams {
  return { limit, offset: (page - 1) * limit }
}

export function plansGetAllQuery(params: PlansQueryParams = {}) {
  return queryOptions({
    queryKey: plansKeys.getAll(params),
    queryFn: () => plansService.getAll(params),
    staleTime: 60 * 1000,
    placeholderData: keepPreviousData,
  })
}
