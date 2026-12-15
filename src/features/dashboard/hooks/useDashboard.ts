import { useQuery } from '@tanstack/react-query'
import { dashboardQuery } from '../lib/dashboard.queries'

export function useDashboard() {
  return useQuery(dashboardQuery())
}
