type RecentConversationItemProps = {
  title: string
  status: 'ACTIVA' | 'COMPLETADO'
  lastMessageLabel: string
}

export const RecentConversationItem = ({
  title,
  status,
  lastMessageLabel,
}: RecentConversationItemProps) => {
  const isActive = status === 'ACTIVA'

  return (
    <article className="flex items-center justify-between rounded-lg border border-transparent bg-dashboard-surface/70 p-4 transition-all hover:border-dashboard-outline/30 hover:bg-dashboard-surface">
      <div className="flex items-center gap-4">
        <span
          className={`material-symbols-outlined ${
            isActive ? 'text-dashboard-primary/60' : 'text-dashboard-text-main/45'
          }`}
        >
          {isActive ? 'chat' : 'chat_bubble'}
        </span>
        <div>
          <p className="text-sm font-bold text-dashboard-text-main">{title}</p>
          <p className="text-[0.62rem] uppercase tracking-wide text-dashboard-text-main/55">
            {lastMessageLabel}
          </p>
        </div>
      </div>

      {isActive ? (
        <span className="inline-flex items-center gap-1.5 rounded-full bg-dashboard-secondary/18 px-3 py-1 text-[0.62rem] font-bold text-dashboard-secondary">
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-dashboard-secondary" />
          ACTIVA
        </span>
      ) : (
        <span className="rounded-full bg-dashboard-surface-alt px-3 py-1 text-[0.62rem] font-bold text-dashboard-text-main/65">
          COMPLETADO
        </span>
      )}
    </article>
  )
}
