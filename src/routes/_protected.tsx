import { createFileRoute } from '@tanstack/react-router'
import { ProtectedRoute } from '../features/auth/components/ProtectedRoute'

export const Route = createFileRoute('/_protected')({
  component: ProtectedRoute,
})
