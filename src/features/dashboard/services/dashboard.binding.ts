import { DashboardServiceImpl } from "./impl/dashboard.service.impl"
import type { DashboardService } from "./dashboard.service"

export const dashboardService: DashboardService = new DashboardServiceImpl()
