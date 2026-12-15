import type { PlanCardApi } from "../dto/plan-card.dto"
import type { PlansQueryParams } from "../dto/plans-query.dto"

export interface PlansService {
  getAll(params?: PlansQueryParams): Promise<PlanCardApi[]>
  save(planId: string): Promise<void>
}
