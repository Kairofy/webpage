import { createFileRoute } from '@tanstack/react-router'
import { PlansPage } from '../../../features/plans/pages/PlansPage'

export const Route = createFileRoute('/_protected/dashboard/planes')({
  component: PlansPage,
})
