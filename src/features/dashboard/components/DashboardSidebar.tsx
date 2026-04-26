import { NavLink } from 'react-router'

type NavItem = {
  label: string
  icon: string
  to: string
  exact?: boolean
  highlightOnActive?: boolean
}

const mainNavItems: NavItem[] = [
  {
    label: 'Crear Conversación',
    icon: 'add_circle',
    to: '/chat',
  },
  { label: 'Panel', icon: 'dashboard', to: '/dashboard', exact: true },
  { label: 'Planes', icon: 'explore', to: '/dashboard/planes' },
  { label: 'Recomendados', icon: 'auto_awesome', to: '/dashboard/recomendados' },
  {
    label: 'Historial',
    icon: 'forum',
    to: '/chat',
    highlightOnActive: false,
  },
]

const footerItems: NavItem[] = [
  { label: 'Ajustes', icon: 'settings', to: '/dashboard/ajustes' },
  { label: 'Cerrar Sesion', icon: 'logout', to: '/login' },
]

const baseNavClass =
  'group flex items-center gap-4 rounded-xl px-4 py-3 text-sm transition-all'

const handleLogout = (_e: React.MouseEvent) => {
  localStorage.removeItem('is_authenticated')
  // Navigation will be handled by the NavLink 'to' prop
}

const renderNavItem = (item: NavItem) => {
  return (
    <NavLink
      key={`${item.label}-${item.to}`}
      to={item.to}
      end={item.exact}
      onClick={item.icon === 'logout' ? handleLogout : undefined}
      className={({ isActive }) =>
        `${baseNavClass} ${
          isActive && item.highlightOnActive !== false
            ? 'bg-dashboard-primary/10 font-bold text-dashboard-primary ring-1 ring-dashboard-primary/25'
            : 'text-dashboard-text-main/70 hover:bg-dashboard-outline/20 hover:text-dashboard-text-main'
        }`
      }
    >
      <span className="material-symbols-outlined text-[1.2rem]">{item.icon}</span>
      <span>{item.label}</span>
    </NavLink>
  )
}
export const DashboardSidebar = () => {
  return (
    <>
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-64 flex-col border-r border-dashboard-outline/15 bg-dashboard-background/95 px-6 py-8 shadow-[0_12px_40px_rgba(29,27,26,0.06)] backdrop-blur-md lg:flex">
        <div className="mb-10 px-2">
          <h1 className="font-display text-2xl italic leading-none text-dashboard-primary">
            Kairofy
          </h1>
        </div>

        <nav className="flex-1 space-y-1">{mainNavItems.map(renderNavItem)}</nav>

        <div className="mt-auto space-y-1 border-t border-dashboard-outline/15 pt-6">
          {footerItems.map(renderNavItem)}
        </div>
      </aside>

      <nav className="fixed inset-x-3 bottom-3 z-40 grid grid-cols-4 gap-1 rounded-2xl border border-dashboard-outline/25 bg-dashboard-surface/92 p-2 shadow-[0_12px_30px_rgba(29,27,26,0.12)] backdrop-blur-lg lg:hidden">
        {mainNavItems.slice(0, 4).map((item) => (
          <NavLink
            key={`mobile-${item.label}-${item.to}`}
            to={item.to}
            end={item.exact}
            className={({ isActive }) =>
              `flex flex-col items-center justify-center gap-1 rounded-xl px-2 py-2 text-[0.65rem] font-semibold uppercase tracking-wide transition-colors ${
                isActive && item.highlightOnActive !== false
                  ? 'bg-dashboard-primary/12 text-dashboard-primary'
                  : 'text-dashboard-text-main/65'
              }`
            }
          >
            <span className="material-symbols-outlined text-[1.15rem]">{item.icon}</span>
            <span>{item.label.split(' ')[0]}</span>
          </NavLink>
        ))}
      </nav>
    </>
  )
}
