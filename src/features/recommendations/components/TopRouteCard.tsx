type TopRouteCardProps = {
  title: string
  description: string
  duration: string
  price: string
  imageUrl: string
  badge?: string
  featured?: boolean
}

export const TopRouteCard = ({
  title,
  description,
  duration,
  price,
  imageUrl,
  badge,
  featured = false,
}: TopRouteCardProps) => {
  if (featured) {
    return (
      <article className="group relative overflow-hidden rounded-2xl shadow-2xl">
        <img
          src={imageUrl}
          alt={title}
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/20 to-transparent" />

        <div className="relative flex min-h-88 flex-col justify-end p-6 sm:p-8">
          {badge && (
            <span className="mb-4 inline-flex w-fit rounded-full bg-dashboard-primary px-3 py-1 text-[0.62rem] font-bold uppercase tracking-widest text-white">
              {badge}
            </span>
          )}

          <h4 className="font-display text-3xl text-white sm:text-4xl">{title}</h4>
          <p className="mt-2 max-w-lg text-sm text-white/80 sm:text-base">{description}</p>

          <div className="mt-5 flex flex-wrap items-center gap-5 text-sm text-white/90">
            <span className="inline-flex items-center gap-2">
              <span className="material-symbols-outlined text-base text-[#ffb2be]">schedule</span>
              {duration}
            </span>
            <span className="inline-flex items-center gap-2">
              <span className="material-symbols-outlined text-base text-[#ffb2be]">payments</span>
              {price}
            </span>
          </div>
        </div>
      </article>
    )
  }

  return (
    <article className="group overflow-hidden rounded-xl border border-dashboard-outline/15 bg-dashboard-surface shadow-lg">
      <div className="relative h-44 overflow-hidden sm:h-48">
        <img
          src={imageUrl}
          alt={title}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        {badge && (
          <span className="absolute right-3 top-3 rounded-full bg-dashboard-secondary px-3 py-1 text-[0.6rem] font-bold uppercase tracking-widest text-white">
            {badge}
          </span>
        )}
      </div>

      <div className="p-5 sm:p-6">
        <h4 className="font-display text-2xl text-dashboard-text-main transition-colors group-hover:text-dashboard-primary">
          {title}
        </h4>
        <p className="mt-2 line-clamp-2 text-sm text-dashboard-text-main/65">{description}</p>

        <div className="mt-4 flex items-center justify-between border-t border-dashboard-outline/15 pt-4 text-sm font-semibold">
          <span>{duration}</span>
          <span className="text-dashboard-secondary">{price}</span>
        </div>
      </div>
    </article>
  )
}
