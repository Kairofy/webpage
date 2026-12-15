import { Link, useRouter } from '@tanstack/react-router'

type LoadErrorProps = {
  title?: string
  message?: string
  onRetry?: () => void
  showRetry?: boolean
  fullHeight?: boolean
}

export function LoadError({
  title = 'Algo no salió como esperábamos',
  message = 'No pudimos cargar esta página. Puede ser un problema momentáneo de conexión.',
  onRetry,
  showRetry = true,
  fullHeight = false,
}: LoadErrorProps) {
  const router = useRouter()

  const retry = () => {
    void router.invalidate()
    onRetry?.()
  }

  return (
    <section
      aria-live="polite"
      className={
        fullHeight
          ? 'flex min-h-screen items-center justify-center bg-dashboard-background px-5 py-16 text-dashboard-text-main'
          : 'bg-dashboard-background px-5 py-16 text-dashboard-text-main'
      }
    >
      <div className="mx-auto max-w-md text-center">
        <span className="material-symbols-outlined text-5xl text-dashboard-primary">error</span>
        <h1 className="mt-6 font-display text-2xl font-bold leading-tight tracking-tight md:text-3xl">
          {title}
        </h1>
        <p className="mt-3 text-sm leading-6 text-dashboard-text-main/65 md:text-base">{message}</p>
        <div className="mt-7 flex flex-wrap justify-center gap-2.5">
          {showRetry && (
            <button
              type="button"
              onClick={retry}
              className="inline-flex items-center gap-2 rounded-full bg-dashboard-primary px-6 py-2.5 text-sm font-bold text-white transition-all hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dashboard-primary focus-visible:ring-offset-2 active:scale-95"
            >
              Reintentar
            </button>
          )}
          <Link
            to="/"
            className="inline-flex items-center gap-2 rounded-full border border-dashboard-outline/30 bg-dashboard-surface px-6 py-2.5 text-sm font-bold text-dashboard-text-main transition-colors hover:border-dashboard-primary hover:text-dashboard-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dashboard-primary focus-visible:ring-offset-2"
          >
            Ir al inicio
          </Link>
        </div>
      </div>
    </section>
  )
}
