type RecommendationCardProps = {
  title: string
  subtitle: string
  imageUrl: string
}

export const RecommendationCard = ({
  title,
  subtitle,
  imageUrl,
}: RecommendationCardProps) => {
  return (
    <article className="group cursor-pointer">
      <div className="relative mb-4 h-48 overflow-hidden rounded-xl shadow-md transition-transform group-hover:-translate-y-1">
        <img
          src={imageUrl}
          alt={title}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute left-3 top-3">
          <span className="rounded bg-white/90 px-2 py-1 text-[0.58rem] font-bold uppercase tracking-widest text-dashboard-primary backdrop-blur">
            Suggested for you
          </span>
        </div>
      </div>
      <h4 className="font-display text-xl font-bold text-dashboard-text-main transition-colors group-hover:text-dashboard-primary">
        {title}
      </h4>
      <p className="mt-1 text-xs italic text-dashboard-text-main/65">{subtitle}</p>
    </article>
  )
}
