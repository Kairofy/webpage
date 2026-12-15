import { useState } from 'react'
import { useNavigate, Link } from '@tanstack/react-router'
import { useLogout } from '@/features/auth/hooks/useLogin'
import { useDashboard } from '../../hooks/useDashboard'
import { useSidebarTouch } from '@/features/dashboard/hooks/useSidebarTouch'
import { useSidebarResize } from '@/features/dashboard/hooks/useSidebarResize'
import { useMediaQuery } from '@/shared/hooks/useMediaQuery'
import { useRecentConversations } from '@/features/conversation/hooks/useConversations'

type NavItem = {
  label: string
  icon: string
  to: string
  exact?: boolean
  highlightOnActive?: boolean
}

const mainNavItems: NavItem[] = [
  { label: 'Chat', icon: 'forum', to: '/chat', exact: true },
  { label: 'Planes', icon: 'explore', to: '/dashboard/planes' },
  { label: 'Recomendados', icon: 'auto_awesome', to: '/dashboard/recomendados' },
]

const userSubItems: NavItem[] = [
  { label: 'Ajustes', icon: 'settings', to: '/dashboard/ajustes' },
  { label: 'Cerrar Sesion', icon: 'logout', to: '/login' },
]

const baseNavClass =
  'group flex items-center gap-4 rounded-xl px-4 py-3 text-sm transition-all'

interface SidebarProps {
  isMobileOpen?: boolean
  onMobileClose?: () => void
}

export const DashboardSidebar = ({ isMobileOpen, onMobileClose }: SidebarProps) => {
  const [isExpanded] = useState(true)
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false)

  const logout = useLogout()
  const { data } = useDashboard()
  const navigate = useNavigate()
  const { data: recentsData, isLoading: recentsLoading } = useRecentConversations(5)
  const { touchOffset, handleTouchStart, handleTouchMove, handleTouchEnd } = useSidebarTouch({
    onClose: onMobileClose,
  })

  const isDesktop = useMediaQuery('(min-width: 1024px)')
  useSidebarResize({ isMobileOpen, isExpanded })

  const handleLogout = (e: React.MouseEvent) => {
    e.preventDefault()
    logout.mutate()
  }

  const handleProfileClick = () => {
    if (!isDesktop) {
      void navigate({ to: '/dashboard/ajustes' })
      onMobileClose?.()
    } else {
      setIsUserMenuOpen(!isUserMenuOpen)
    }
  }

  const renderNavItem = (item: NavItem, isSubItem = false) => {
    const isLogout = item.icon === 'logout'

    return (
      <Link
        key={`${item.label}-${item.to}`}
        to={item.to}
        activeOptions={{ exact: item.exact }}
        activeProps={{
          className:
            !isLogout && item.highlightOnActive !== false
              ? 'bg-dashboard-primary/10 font-bold text-dashboard-primary'
              : '',
        }}
        inactiveProps={{
          className: !isLogout
            ? 'text-dashboard-text-main/70 hover:bg-dashboard-outline/20 hover:text-dashboard-text-main'
            : '',
        }}
        onClick={(e) => {
          if (isLogout) handleLogout(e)
          if (!isDesktop) {
            onMobileClose?.()
          }
        }}
        className={`${baseNavClass} ${
          isLogout ? 'text-red-500 hover:bg-red-50 hover:text-red-600' : ''
        } ${isSubItem ? 'py-2 opacity-80' : ''}`}
      >
        <span className="material-symbols-outlined text-[1.2rem] shrink-0">{item.icon}</span>
        <span className="truncate">{item.label}</span>
      </Link>
    )
  }

  const recentConversations = recentsData?.data ?? []

  return (
    <>
      <div
        className={`fixed inset-0 z-40 bg-black/40 backdrop-blur-sm transition-opacity duration-300 lg:hidden ${isMobileOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}
        onClick={onMobileClose}
      />

      <aside
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
        style={{
          width: isMobileOpen ? (isDesktop ? '256px' : '85%') : '0',
          transform: isMobileOpen ? `translateX(${touchOffset}px)` : 'translateX(-100%)',
        }}
        className={`fixed inset-y-0 left-0 z-50 flex flex-col border-r border-dashboard-outline/15 bg-dashboard-background/95 py-8 shadow-[0_12px_40px_rgba(29,27,26,0.06)] backdrop-blur-md transition-all duration-300 ease-in-out overflow-hidden
          ${isMobileOpen ? 'px-6' : 'lg:px-6'}`}
      >
        <div className="mb-10 flex items-center justify-between px-2">
          <h1 className="font-display text-2xl italic leading-none text-dashboard-primary">
            Kairofy
          </h1>

          <button
            onClick={onMobileClose}
            className="grid size-8 place-items-center rounded-full bg-dashboard-outline/10 text-dashboard-text-main/50 hover:bg-dashboard-outline/20 transition-colors"
          >
            <span className="material-symbols-outlined text-lg">close</span>
          </button>
        </div>

        <nav className="flex-1 space-y-1 overflow-y-auto overflow-x-hidden custom-scrollbar">
          {mainNavItems.map((item) => renderNavItem(item))}

          {/* Recientes section */}
          <div className="pt-4">
            <div className="flex items-center justify-between px-4 pb-2">
              <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-dashboard-text-main/35">
                Recientes
              </span>
              <Link
                to="/chat"
                onClick={() => !isDesktop && onMobileClose?.()}
                className="text-[10px] text-dashboard-text-main/40 hover:text-dashboard-primary transition-colors"
              >
                Ver todas
              </Link>
            </div>

            <div className="space-y-0.5">
              {recentsLoading ? (
                <>
                  {Array.from({ length: 4 }).map((_, i) => (
                    <div
                      key={i}
                      className="mx-2 h-8 animate-pulse rounded-lg bg-dashboard-outline/10"
                    />
                  ))}
                </>
              ) : recentConversations.length === 0 ? (
                <p className="px-4 py-2 text-xs text-dashboard-text-main/30 italic">
                  Sin conversaciones aún
                </p>
              ) : (
                recentConversations.map((conv) => (
                  <Link
                    key={conv.id}
                    to="/chat/$id"
                    params={{ id: conv.id }}
                    onClick={() => !isDesktop && onMobileClose?.()}
                    className="flex items-center gap-3 rounded-lg px-4 py-2 text-xs transition-all"
                    activeProps={{
                      className: 'bg-dashboard-primary/10 text-dashboard-primary font-medium',
                    }}
                    inactiveProps={{
                      className:
                        'text-dashboard-text-main/70 hover:bg-dashboard-outline/15 hover:text-dashboard-text-main',
                    }}
                  >
                    <span className="truncate leading-tight">{conv.title}</span>
                  </Link>
                ))
              )}
            </div>
          </div>
        </nav>

        <div className="mt-auto space-y-2">
          <div className="flex flex-col-reverse space-y-reverse space-y-1">
            <button
              onClick={handleProfileClick}
              className="group flex w-full items-center gap-4 rounded-xl px-4 py-3 text-sm text-dashboard-text-main/70 transition-all hover:bg-dashboard-outline/20 hover:text-dashboard-text-main"
            >
              {data?.avatarUrl ? (
                <img
                  src={data.avatarUrl}
                  alt={data.nickname}
                  className="h-6 w-6 shrink-0 rounded-full object-cover grayscale opacity-70 group-hover:grayscale-0 group-hover:opacity-100 transition-all"
                />
              ) : (
                <span className="material-symbols-outlined text-[1.2rem] shrink-0">
                  account_circle
                </span>
              )}
              <span className="truncate font-medium flex-1 text-left">
                {data?.nickname || 'Cargando...'}
              </span>
              <span
                className={`material-symbols-outlined text-sm transition-transform lg:block hidden ${isUserMenuOpen ? 'rotate-180' : ''}`}
              >
                expand_more
              </span>
            </button>

            {isUserMenuOpen && (
              <div className="space-y-1 pl-4 animate-in fade-in slide-in-from-bottom-1 duration-200 lg:block hidden">
                {userSubItems.map((item) => renderNavItem(item, true))}
                <div className="mx-2 my-1 border-t border-dashboard-outline/10" />
              </div>
            )}
          </div>
        </div>
      </aside>
    </>
  )
}
