import type { DashboardSummary } from "../dto/dashboard.dto"

export interface DashboardService {
  getSummary(): Promise<DashboardSummary>
}
