import manizalesBackground from '../../../assets/manizales_background.jpg'
import { RecentConversationItem } from '../components/RecentConversationItem'
import { RecommendationCard } from '../components/RecommendationCard'
import { useDashboard } from '../hooks/useDashboard'

export const DashboardMainPage = () => {
  const { data, isLoading, error } = useDashboard()

  if (isLoading) {
    return (
      <div className="flex h-96 items-center justify-center">
        <div className="h-12 w-12 animate-spin rounded-full border-4 border-dashboard-primary border-t-transparent"></div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="flex h-96 flex-col items-center justify-center gap-4">
        <p className="text-red-500 font-semibold">Error al cargar el dashboard</p>
        <p className="text-sm text-gray-500">{error.detail || 'Ocurrió un problema inesperado'}</p>
      </div>
    )
  }

  const recentConversations = data?.recent_conversations || []
  const recommendations = data?.recommendations || []
  const latestPlan = data?.latest_plan

  return (
    <section className="mx-auto w-full max-w-6xl py-6 sm:py-10">
      <header className="mb-12 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 className="font-display text-4xl font-bold tracking-tight text-dashboard-main sm:text-5xl">
            Tu aventura comienza aquí
          </h2>
        </div>

        <button
          type="button"
          className="inline-flex items-center gap-2 self-start rounded-full bg-dashboard-primary px-6 py-3 text-sm font-bold text-white shadow-lg transition-all hover:scale-[1.02] hover:bg-[#d11259]"
        >
          <span className="material-symbols-outlined">add_comment</span>
          NUEVA CONVERSACION
        </button>
      </header>

      {latestPlan && (
        <section className="mb-14">
          <h3 className="mb-4 text-xs font-semibold uppercase tracking-widest text-dashboard-text-main/55">
            Tu Ultimo Plan Generado
          </h3>
          <article className="flex flex-col items-stretch gap-6 rounded-xl border border-dashboard-outline/30 bg-white/88 p-6 shadow-[0_12px_40px_rgba(29,27,26,0.04)] md:flex-row md:items-center">
            <div className="h-32 w-full shrink-0 overflow-hidden rounded-lg md:w-48">
              <img
                src={latestPlan.imageUrl || manizalesBackground}
                alt={latestPlan.title}
                className="h-full w-full object-cover grayscale opacity-85"
              />
            </div>
            <div className="flex-1">
              <h4 className="mb-2 font-display text-3xl font-bold text-dashboard-text-main">
                {latestPlan.title}
              </h4>
              <div className="flex flex-wrap gap-5 text-xs text-dashboard-text-main/65">
                <span className="inline-flex items-center gap-1">
                  <span className="material-symbols-outlined text-sm">location_on</span>
                  {latestPlan.stops_count} paradas
                </span>
                <span className="inline-flex items-center gap-1">
                  <span className="material-symbols-outlined text-sm">calendar_today</span>
                  Creado el {new Date(latestPlan.created_at).toLocaleDateString()}
                </span>
              </div>
            </div>
            <button
              type="button"
              className="rounded-full border border-dashboard-primary px-6 py-2 text-xs font-bold text-dashboard-primary transition-colors hover:bg-dashboard-primary hover:text-white"
            >
              VER DETALLE
            </button>
          </article>
        </section>
      )}

      <section className="mb-14">
        <div className="mb-6 flex items-center justify-between">
          <h3 className="text-xs font-semibold uppercase tracking-widest text-dashboard-text-main/55">
            Conversaciones Recientes
          </h3>
          <button
            type="button"
            className="text-xs font-bold text-dashboard-primary hover:underline"
          >
            Ver Historial
          </button>
        </div>

        <div className="space-y-3">
          {recentConversations.length > 0 ? (
            recentConversations.map((conversation: any) => (
              <RecentConversationItem
                key={conversation.id || conversation.title}
                title={conversation.title}
                status={conversation.status}
                lastMessageLabel={conversation.last_message_at ? `Hace ${conversation.last_message_at}` : 'Sin mensajes'}
              />
            ))
          ) : (
            <p className="text-center py-8 text-sm text-gray-400 italic">No tienes conversaciones recientes</p>
          )}
        </div>
      </section>

      <section>
        <h3 className="mb-8 text-xs font-semibold uppercase tracking-widest text-dashboard-text-main/55">
          Recomendaciones Curadas
        </h3>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {recommendations.length > 0 ? (
            recommendations.map((recommendation: any) => (
              <RecommendationCard
                key={recommendation.id || recommendation.title}
                title={recommendation.title}
                subtitle={recommendation.subtitle}
                imageUrl={recommendation.imageUrl || manizalesBackground}
              />
            ))
          ) : (
            <p className="col-span-3 text-center py-8 text-sm text-gray-400 italic">No hay recomendaciones disponibles en este momento</p>
          )}
        </div>
      </section>

      <footer className="mt-16 flex flex-col gap-4 border-t border-dashboard-outline/20 py-8 text-[0.62rem] uppercase tracking-widest text-dashboard-text-main/55 sm:flex-row sm:items-center sm:justify-between">
        <p>© 2024 Kairofy Management • Manizales, Colombia</p>
        <div className="flex gap-6">
          <a href="#" className="transition-colors hover:text-dashboard-primary">
            Terminos
          </a>
          <a href="#" className="transition-colors hover:text-dashboard-primary">
            Privacidad
          </a>
          <a href="#" className="transition-colors hover:text-dashboard-primary">
            Soporte
          </a>
        </div>
      </footer>
    </section>
  )
}
