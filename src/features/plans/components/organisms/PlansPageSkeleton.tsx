import { PLANS_PAGE_SIZE } from "../../constants"

const PlanCardSkeleton = () => (
  <div className="overflow-hidden rounded-xl border border-dashboard-outline/15 bg-dashboard-surface/88 animate-pulse">
    <div className="h-56 bg-dashboard-outline/10 sm:h-64" />
    <div className="space-y-4 p-6 sm:p-7">
      <div className="h-6 w-3/4 rounded-lg bg-dashboard-outline/10" />
      <div className="h-4 w-1/2 rounded-lg bg-dashboard-outline/8" />
      <div className="h-4 w-1/3 rounded-lg bg-dashboard-outline/8" />
    </div>
  </div>
)

export const PlansPageSkeleton = () => (
  <div className="grid grid-cols-1 gap-7 md:grid-cols-2 xl:grid-cols-3">
    {Array.from({ length: PLANS_PAGE_SIZE }).map((_, i) => (
      <PlanCardSkeleton key={i} />
    ))}
  </div>
)
