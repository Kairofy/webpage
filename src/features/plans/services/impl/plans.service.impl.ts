import { apiClient } from "@/shared/lib/api/client"
import type { PlanCardApi } from "../../dto/plan-card.dto"
import type { PlansQueryParams } from "../../dto/plans-query.dto"
import { PLANS_PAGE_SIZE } from "../../constants"
import type { PlansService } from "../plans.service"

const BASE = "/chat/plans"

export class PlansServiceImpl implements PlansService {
  async getAll({
    limit = PLANS_PAGE_SIZE,
    offset = 0,
  }: PlansQueryParams = {}): Promise<PlanCardApi[]> {
    const data = await apiClient.get<PlanCardApi[] | { data?: PlanCardApi[] }>(BASE, {
      params: { limit, offset },
    })
    return Array.isArray(data) ? data : (data?.data ?? [])
  }

  async save(planId: string): Promise<void> {
    await apiClient.patch<unknown>(`${BASE}/${planId}/persist`)
  }
}
