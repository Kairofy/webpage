import { Outlet } from 'react-router'
import { DashboardSidebar } from '../components/DashboardSidebar'
import { DashboardTopBar } from '../components/DashboardTopBar'

export const DashboardLayout = () => {
  return (
    <div className="relative min-h-screen overflow-hidden bg-dashboard-background pb-24 text-dashboard-text-main lg:pb-0">
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 opacity-40">
        <div className="absolute inset-0 bg-gradient-to-tr from-dashboard-primary/10 via-transparent to-dashboard-secondary/8" />
      </div>

      <div aria-hidden="true" className="pointer-events-none fixed right-0 top-0 z-0 h-32 w-32 opacity-10">
        <div className="h-full w-full border-r-[40px] border-t-[40px] border-dashboard-primary" />
      </div>

      <div aria-hidden="true" className="pointer-events-none fixed bottom-0 left-0 z-0 h-32 w-32 opacity-10 lg:left-64">
        <div className="h-full w-full border-b-[40px] border-l-[40px] border-dashboard-secondary" />
      </div>

      <DashboardSidebar />

      <main className="relative z-10 min-h-screen lg:ml-64">
        <DashboardTopBar />
        <div className="px-4 pb-10 pt-4 sm:px-8 lg:px-12">
          <Outlet />
        </div>
      </main>
    </div>
  )
}
