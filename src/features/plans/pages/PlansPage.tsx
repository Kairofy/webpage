import { useState } from 'react'
import { useNavigate } from '@tanstack/react-router'
import { usePlans } from '../hooks/usePlans'
import type { PlanCardApi } from '../types'
import manizalesBackground from '../../../assets/manizales_background.jpg'
import { PlanCard } from '../components/PlanCard'

const LIMIT = 6

function formatPlanDate(created_at: string, duration_days: number): string {
  const start = new Date(created_at)
  const end = new Date(start)
  end.setDate(end.getDate() + duration_days - 1)

  const fmt = (d: Date) =>
    d.toLocaleDateString('es-CO', { day: '2-digit', month: 'short', year: 'numeric' })

  return `${fmt(start)} · ${duration_days} día${duration_days !== 1 ? 's' : ''}`
}

function formatBudget(budget_total: number, budget_currency: string): string {
  return `${budget_currency} ${budget_total.toLocaleString('es-CO')}`
}

const EmptyState = () => {
  const navigate = useNavigate()

  return (
    <div className="flex flex-col items-center justify-center py-24 text-center space-y-6">
      <div className="w-20 h-20 rounded-3xl bg-dashboard-primary/8 flex items-center justify-center">
        <span className="material-symbols-outlined text-4xl text-dashboard-primary/50">
          explore_off
        </span>
      </div>
      <div className="space-y-2 max-w-xs">
        <h3 className="font-display text-2xl font-medium text-dashboard-text-main">
          Aún no tienes planes
        </h3>
        <p className="text-sm leading-relaxed text-dashboard-text-main/50">
          Inicia una conversación y el agente construirá tu plan de viaje ideal.
        </p>
      </div>
      <button
        onClick={() => void navigate({ to: '/chat' })}
        className="inline-flex items-center gap-2 rounded-full bg-dashboard-primary px-6 py-3 text-sm font-medium text-white shadow-lg shadow-dashboard-primary/20 transition-all hover:-translate-y-0.5 hover:shadow-xl"
      >
        <span className="material-symbols-outlined text-base">forum</span>
        Explorar Chat
      </button>
    </div>
  )
}

const PlanCardSkeleton = () => (
  <div className="overflow-hidden rounded-xl border border-dashboard-outline/15 bg-dashboard-surface/88 animate-pulse">
    <div className="h-56 bg-dashboard-outline/10 sm:h-64" />
    <div className="space-y-4 p-6 sm:p-7">
      <div className="h-6 w-3/4 rounded-lg bg-dashboard-outline/10" />
      <div className="h-4 w-1/2 rounded-lg bg-dashboard-outline/8" />
      <div className="h-4 w-1/3 rounded-lg bg-dashboard-outline/8" />
    </div>
  </div>
)

export const PlansPage = () => {
  const [page, setPage] = useState(0)
  const { data: plans, isLoading, isFetching } = usePlans(page, LIMIT)

  const hasPrev = page > 0
  const hasNext = (plans?.length ?? 0) >= LIMIT

  const renderContent = () => {
    if (isLoading) {
      return (
        <div className="grid grid-cols-1 gap-7 md:grid-cols-2 xl:grid-cols-3">
          {Array.from({ length: LIMIT }).map((_, i) => (
            <PlanCardSkeleton key={i} />
          ))}
        </div>
      )
    }

    if (!plans || plans.length === 0) {
      return <EmptyState />
    }

    return (
      <>
        <div
          className={`grid grid-cols-1 gap-7 md:grid-cols-2 xl:grid-cols-3 transition-opacity duration-200 ${isFetching ? 'opacity-60' : 'opacity-100'}`}
        >
          {plans.map((plan: PlanCardApi) => (
            <PlanCard
              key={plan.id}
              title={plan.title}
              dateRange={formatPlanDate(plan.created_at, plan.duration_days)}
              amountLabel="Inversión Estimada"
              amount={formatBudget(plan.budget_total, plan.budget_currency)}
              imageUrl={manizalesBackground}
              status="Por Hacer"
              rating={0}
            />
          ))}
        </div>

        {(hasPrev || hasNext) && (
          <div className="flex items-center justify-center gap-4 pt-10">
            <button
              onClick={() => setPage((p) => p - 1)}
              disabled={!hasPrev || isFetching}
              className="inline-flex items-center gap-2 rounded-full border border-dashboard-outline/20 bg-dashboard-surface/40 px-5 py-2.5 text-sm text-dashboard-text-main/70 transition-all hover:bg-dashboard-outline/10 hover:text-dashboard-text-main disabled:pointer-events-none disabled:opacity-30"
            >
              <span className="material-symbols-outlined text-base">chevron_left</span>
              Anterior
            </button>

            <span className="text-xs text-dashboard-text-main/40 tabular-nums">
              Página {page + 1}
            </span>

            <button
              onClick={() => setPage((p) => p + 1)}
              disabled={!hasNext || isFetching}
              className="inline-flex items-center gap-2 rounded-full border border-dashboard-outline/20 bg-dashboard-surface/40 px-5 py-2.5 text-sm text-dashboard-text-main/70 transition-all hover:bg-dashboard-outline/10 hover:text-dashboard-text-main disabled:pointer-events-none disabled:opacity-30"
            >
              Siguiente
              <span className="material-symbols-outlined text-base">chevron_right</span>
            </button>
          </div>
        )}
      </>
    )
  }

  return (
    <section className="mx-auto w-full max-w-7xl pb-8 pt-4 sm:pt-8">
      <header className="mb-10 space-y-4 sm:mb-12">
        <span className="text-xs font-bold uppercase tracking-[0.2em] text-dashboard-primary">
          Mi Colección Personal
        </span>
        <h1 className="font-display text-5xl leading-none tracking-tight text-dashboard-text-main sm:text-6xl">
          Mis Planes
        </h1>
        <p className="max-w-2xl text-base leading-relaxed text-dashboard-text-main/65 sm:text-lg">
          Gestiona tus planes de viaje generados por el agente. Explora rutas, presupuestos y
          experiencias únicas.
        </p>
      </header>

      {renderContent()}
    </section>
  )
}
