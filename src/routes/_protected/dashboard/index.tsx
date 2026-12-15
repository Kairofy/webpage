import { Navigate, createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/_protected/dashboard/')({
  component: () => <Navigate to="/chat" replace />,
})
