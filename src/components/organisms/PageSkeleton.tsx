export function PageSkeleton() {
  return (
    <div className="min-h-screen bg-dashboard-background p-6 sm:p-10">
      <div className="mx-auto max-w-7xl animate-pulse space-y-6">
        <div className="h-8 w-48 rounded-lg bg-dashboard-outline/15" />
        <div className="h-64 w-full rounded-2xl bg-dashboard-outline/10" />
      </div>
    </div>
  )
}
