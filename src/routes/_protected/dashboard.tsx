import { createFileRoute } from '@tanstack/react-router'
import { DashboardTemplate } from '../../features/dashboard/templates/DashboardTemplate'

export const Route = createFileRoute('/_protected/dashboard')({
  component: DashboardTemplate,
})
