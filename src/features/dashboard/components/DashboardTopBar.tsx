export const DashboardTopBar = () => {
  return (
    <header className="flex h-16 items-center justify-between gap-4 px-4 sm:px-8 lg:px-12">
      <div className="w-full max-w-md">
        <label className="relative block" htmlFor="dashboard-search">
          <span className="material-symbols-outlined pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-dashboard-text-main/35">
            search
          </span>
          <input
            id="dashboard-search"
            type="text"
            placeholder="Buscar experiencias..."
            className="w-full rounded-full border border-dashboard-outline/30 bg-dashboard-surface px-10 py-2.5 text-sm text-dashboard-text-main outline-none transition-all placeholder:text-dashboard-text-main/45 focus:border-dashboard-secondary focus:ring-2 focus:ring-dashboard-secondary/20"
          />
        </label>
      </div>

      <div className="hidden items-center gap-4 text-dashboard-primary sm:flex">
        <button
          type="button"
          className="material-symbols-outlined rounded-full p-1.5 transition-colors hover:bg-dashboard-outline/25"
          aria-label="Notificaciones"
        >
          notifications
        </button>

        <button
          type="button"
          className="flex items-center gap-2 rounded-full px-2 py-1 transition-colors hover:bg-dashboard-outline/25"
        >
          <span className="material-symbols-outlined">account_circle</span>
          <span className="text-xs font-semibold text-dashboard-text-main">Juliana V.</span>
        </button>
      </div>
    </header>
  )
}
