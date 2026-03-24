type QuickPromptButtonProps = {
  icon: string
  label: string
  isActive?: boolean
  onClick: () => void
}

export const QuickPromptButton = ({
  icon,
  label,
  isActive = false,
  onClick,
}: QuickPromptButtonProps) => {
  return (
    <button
      type="button"
      onClick={onClick}
      className="group flex w-full max-w-[8.2rem] flex-col items-center gap-2"
      aria-pressed={isActive}
    >
      <div
        className={`flex h-14 w-14 items-center justify-center rounded-xl shadow-sm transition-all duration-300 group-hover:-translate-y-1 group-hover:shadow-lg ${
          isActive
            ? 'bg-dashboard-primary text-white -translate-y-1 shadow-lg'
            : 'bg-dashboard-surface-alt text-dashboard-primary group-hover:bg-dashboard-primary group-hover:text-white'
        }`}
      >
        <span className="material-symbols-outlined text-[1.65rem]">{icon}</span>
      </div>
      <span
        className={`text-[0.62rem] font-bold uppercase tracking-[0.16em] transition-colors ${
          isActive
            ? 'text-dashboard-primary'
            : 'text-dashboard-text-main/65 group-hover:text-dashboard-primary'
        }`}
      >
        {label}
      </span>
    </button>
  )
}
