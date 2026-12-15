import { createFileRoute, Outlet, redirect } from '@tanstack/react-router'
import { authSessionQuery } from '../features/auth/lib/auth.queries'
import { isAuthenticationError } from '../features/auth/lib/auth.guard'

export const Route = createFileRoute('/_protected')({
  beforeLoad: async ({ context }) => {
    try {
      await context.queryClient.ensureQueryData(authSessionQuery())
    } catch (error) {
      if (isAuthenticationError(error)) {
        throw redirect({ to: '/login' })
      }
      throw error
    }
  },
  component: ProtectedLayout,
})

function ProtectedLayout() {
  return <Outlet />
}
