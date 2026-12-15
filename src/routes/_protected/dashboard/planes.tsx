import { createFileRoute } from '@tanstack/react-router'
import { useSuspenseQuery } from '@tanstack/react-query'
import { PlansPageSkeleton } from '../../../features/plans/components/organisms/PlansPageSkeleton'
import {
  plansGetAllQuery,
  plansPageParams,
} from '../../../features/plans/lib/plans.queries'
import { parsePlansSearch } from '../../../features/plans/lib/plans.search'
import { PlansPage } from '../../../features/plans/pages/PlansPage'

export const Route = createFileRoute('/_protected/dashboard/planes')({
  head: () => ({
    meta: [{ title: 'Mis planes — Kairofy' }],
  }),
  validateSearch: (search: Record<string, unknown>) => parsePlansSearch(search),
  loaderDeps: ({ search }) => ({ page: search.page }),
  pendingComponent: PlansPageSkeleton,
  loader: async ({ deps, context }) => {
    await context.queryClient.ensureQueryData(plansGetAllQuery(plansPageParams(deps.page)))
  },
  component: PlansRoute,
})

function PlansRoute() {
  const { page } = Route.useSearch()
  const navigate = Route.useNavigate()
  const { data: plans, isFetching } = useSuspenseQuery(
    plansGetAllQuery(plansPageParams(page)),
  )

  return (
    <PlansPage
      plans={plans}
      page={page}
      isFetching={isFetching}
      onPageChange={(nextPage) =>
        void navigate({ to: '/dashboard/planes', search: { page: nextPage } })
      }
    />
  )
}
