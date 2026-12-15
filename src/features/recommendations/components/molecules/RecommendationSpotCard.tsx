type RecommendationSpotCardProps = {
  title: string
  description: string
  tag: string
  rating: string
  imageUrl: string
  verified?: boolean
}

export const RecommendationSpotCard = ({
  title,
  description,
  tag,
  rating,
  imageUrl,
  verified = false,
}: RecommendationSpotCardProps) => {
  return (
    <article className="rounded-xl border border-dashboard-outline/15 bg-dashboard-surface p-4 shadow-sm transition-shadow hover:shadow-xl">
      <div className="mb-4 aspect-square overflow-hidden rounded-lg">
        <img src={imageUrl} alt={title} className="h-full w-full object-cover" />
      </div>

      <div className="mb-2 flex items-start justify-between gap-2">
        <span className="rounded bg-dashboard-surface-alt px-2 py-0.5 text-[0.6rem] font-bold uppercase tracking-wider text-dashboard-primary">
          {tag}
        </span>
        <span className="inline-flex items-center text-dashboard-primary">
          <span className="material-symbols-outlined text-sm">star</span>
          <span className="ml-1 text-xs font-bold">{rating}</span>
        </span>
      </div>

      <h5 className="text-lg font-bold leading-tight text-dashboard-text-main">{title}</h5>
      <p className="mt-1 text-xs text-dashboard-text-main/60">{description}</p>

      {verified && (
        <span className="mt-3 inline-flex items-center text-[0.62rem] font-extrabold uppercase tracking-tight text-dashboard-secondary">
          <span className="material-symbols-outlined mr-1 text-xs">verified</span>
          Best Rated
        </span>
      )}
    </article>
  )
}
