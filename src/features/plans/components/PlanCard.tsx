type PlanStatus = 'Por Hacer' | 'En Progreso' | 'Finalizado'

type PlanCardProps = {
  title: string
  dateRange: string
  amountLabel: string
  amount: string
  imageUrl: string
  status: PlanStatus
  rating: number
}

const statusClassMap: Record<PlanStatus, string> = {
  'Por Hacer': 'bg-dashboard-surface-alt/95 text-dashboard-text-main/70',
  'En Progreso': 'bg-[#ff9800] text-white',
  Finalizado: 'bg-dashboard-primary text-white',
}

const buildStars = (rating: number) => {
  return Array.from({ length: 5 }, (_, index) => {
    if (index + 1 <= rating) {
      return 'star'
    }

    if (index < rating) {
      return 'star_half'
    }

    return 'star'
  })
}

export const PlanCard = ({
  title,
  dateRange,
  amountLabel,
  amount,
  imageUrl,
  status,
  rating,
}: PlanCardProps) => {
  const stars = buildStars(rating)

  return (
    <article className="group overflow-hidden rounded-xl border border-dashboard-outline/15 bg-dashboard-surface/88 shadow-[0_12px_40px_rgba(29,27,26,0.06)] transition-transform duration-500 hover:-translate-y-2">
      <div className="relative h-56 overflow-hidden sm:h-64">
        <img
          src={imageUrl}
          alt={title}
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute left-4 top-4">
          <span
            className={`rounded-full px-3 py-1 text-[0.62rem] font-bold uppercase tracking-wider shadow-sm ${statusClassMap[status]}`}
          >
            {status}
          </span>
        </div>
      </div>

      <div className="space-y-4 p-6 sm:p-7">
        <h3 className="font-display text-2xl font-semibold leading-tight text-dashboard-text-main transition-colors group-hover:text-dashboard-primary">
          {title}
        </h3>

        <div className="flex items-center gap-2 text-sm text-dashboard-text-main/65">
          <span className="material-symbols-outlined text-sm">calendar_today</span>
          <span>{dateRange}</span>
        </div>

        <div className="flex items-center justify-between border-t border-dashboard-outline/15 pt-3.5">
          <div>
            <p className="mb-1 text-[0.62rem] font-bold uppercase tracking-widest text-dashboard-text-main/55">
              {amountLabel}
            </p>
            <p className="text-lg font-bold text-dashboard-primary">{amount}</p>
          </div>

          <div className="flex gap-0.5 text-[#FFC107]">
            {stars.map((star, index) => (
              <span
                key={`${title}-star-${index}`}
                className={`material-symbols-outlined text-sm ${
                  star === 'star' || star === 'star_half'
                    ? ''
                    : 'text-dashboard-text-main/20'
                }`}
              >
                {star}
              </span>
            ))}
          </div>
        </div>
      </div>
    </article>
  )
}
