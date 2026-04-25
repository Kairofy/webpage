import { LoginPage } from './features/auth/pages/LoginPage'
import { RegisterPage } from './features/auth/pages/RegisterPage'
import { DashboardLayout } from './features/dashboard/layouts/DashboardLayout'
import { ChatPage } from './features/chat/pages/ChatPage'
import { DashboardMainPage } from './features/dashboard/pages/DashboardMainPage'
import { PlansPage } from './features/plans/pages/PlansPage'
import { RecommendationsPage } from './features/recommendations/pages/RecommendationsPage'
import { Navigate, Route, Routes } from 'react-router'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ProtectedRoute, PublicRoute } from './features/auth/components/ProtectedRoute';

function App() {
  const queryClient = new QueryClient();
  return (
      <QueryClientProvider client={queryClient}>
        <Routes>
          <Route path="/" element={<Navigate replace to="/login" />} />
          
          {/* Rutas Públicas */}
          <Route element={<PublicRoute />}>
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />
          </Route>

          {/* Rutas Protegidas */}
          <Route element={<ProtectedRoute />}>
            <Route path="/dashboard" element={<DashboardLayout />}>
              <Route index element={<DashboardMainPage />} />
              <Route path="planes" element={<PlansPage />} />
              <Route path="recomendados" element={<RecommendationsPage />} />
            </Route>
            <Route path="/chat" element={<DashboardLayout />}>
              <Route index element={<ChatPage />} />
            </Route>
          </Route>

          <Route path="*" element={<Navigate replace to="/login" />} />
        </Routes>
      </QueryClientProvider>
  )
}
export default App
