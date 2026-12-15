export type PlanCardApi = {
  id: string
  title: string
  duration_days: number
  budget_total: number
  budget_currency: string
  created_at: string
  is_persisted?: boolean
}
