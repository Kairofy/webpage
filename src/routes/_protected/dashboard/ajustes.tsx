import { createFileRoute } from '@tanstack/react-router'
import { SettingsPage } from '../../../features/dashboard/pages/SettingsPage'

export const Route = createFileRoute('/_protected/dashboard/ajustes')({
  component: SettingsPage,
})
