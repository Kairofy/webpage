import { useState } from 'react'
import { Outlet } from '@tanstack/react-router'
import { DashboardSidebar } from '../components/organisms/DashboardSidebar'
import { DashboardTopBar } from '../components/organisms/DashboardTopBar'

export const DashboardTemplate = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false)

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-dashboard-background pb-10 text-dashboard-text-main lg:pb-0">
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 opacity-40">
        <div className="absolute inset-0 bg-gradient-to-tr from-dashboard-primary/10 via-transparent to-dashboard-secondary/8" />
      </div>

      {/* Floating Sandwich Toggle for PC & Mobile */}
      <button 
        onClick={() => setIsSidebarOpen(!isSidebarOpen)}
        className={`fixed top-4 z-[60] grid size-12 place-items-center rounded-2xl bg-dashboard-surface/80 text-dashboard-text-main shadow-lg backdrop-blur-md border border-dashboard-outline/10 hover:bg-dashboard-outline/20 transition-all duration-300 ease-in-out ${isSidebarOpen ? 'left-[calc(85%+1rem)] lg:left-[272px] lg:opacity-0 lg:pointer-events-none opacity-0 pointer-events-none' : 'left-4 opacity-100'}`}
      >
        <span className="material-symbols-outlined text-2xl">
          menu
        </span>
      </button>

      <DashboardSidebar 
        isMobileOpen={isSidebarOpen} 
        onMobileClose={() => setIsSidebarOpen(false)} 
      />

      <main 
        className="relative z-10 min-h-screen transition-all duration-300 ease-in-out lg:pl-[var(--sidebar-width,0px)]"
      >
        <div className="mx-auto flex min-h-screen w-full max-w-7xl flex-col">
           <DashboardTopBar />
           <div className="flex-1 px-4 pb-10 pt-4 sm:px-8 lg:px-12">
             <Outlet />
           </div>
        </div>
      </main>
    </div>
  )
}
