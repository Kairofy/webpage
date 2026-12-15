import { queryOptions } from "@tanstack/react-query"
import { dashboardService } from "../services/dashboard.binding"

export const dashboardKeys = {
  all: () => ["dashboard"] as const,
}

export function dashboardQuery() {
  return queryOptions({
    queryKey: dashboardKeys.all(),
    queryFn: () => dashboardService.getSummary(),
    staleTime: 5 * 60 * 1000,
  })
}
