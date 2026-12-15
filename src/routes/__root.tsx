import { useEffect, type ReactNode } from 'react'
import type { QueryClient } from '@tanstack/react-query'
import { QueryClientProvider } from '@tanstack/react-query'
import { TanStackRouterDevtools } from '@tanstack/react-router-devtools'
import { ReactQueryDevtools } from '@tanstack/react-query-devtools'
import {
  HeadContent,
  Outlet,
  Scripts,
  createRootRouteWithContext,
  useRouter,
} from '@tanstack/react-router'
import { LoadError } from '@/shared/components/organisms/LoadError'
import appCss from '../index.css?url'
import useDarkMode from '@/shared/hooks/useDarkMode'

function NotFoundComponent() {
  return (
    <LoadError
      showRetry={false}
      title="No encontramos esta página"
      message="El enlace puede estar roto o el contenido ya no está disponible."
    />
  )
}

function ErrorComponent({ error, reset }: { error: unknown; reset: () => void }) {
  const router = useRouter()

  useEffect(() => {
    console.error('Root error boundary:', error)
  }, [error])

  return (
    <LoadError
      onRetry={() => {
        void router.invalidate()
        reset()
      }}
      message="No pudimos cargar esta página. Revisa tu conexión e inténtalo de nuevo."
    />
  )
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: 'utf-8' },
      { name: 'viewport', content: 'width=device-width, initial-scale=1.0' },
      { title: 'kairofy-frontend' },
    ],
    links: [
      { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' },
      { rel: 'stylesheet', href: appCss },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
})

function RootShell({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  )
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext()
  useDarkMode()

  return (
    <QueryClientProvider client={queryClient}>
      <Outlet />
      {import.meta.env.DEV && (
        <>
          <ReactQueryDevtools initialIsOpen={false} />
          <TanStackRouterDevtools position="bottom-right" initialIsOpen={false} />
        </>
      )}
    </QueryClientProvider>
  )
}
