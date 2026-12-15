import { PlansServiceImpl } from "./impl/plans.service.impl"
import type { PlansService } from "./plans.service"

export const plansService: PlansService = new PlansServiceImpl()
