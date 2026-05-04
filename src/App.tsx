import { LoginPage } from './features/auth/pages/LoginPage'
import { RegisterPage } from './features/auth/pages/RegisterPage'
import { DashboardLayout } from './features/dashboard/layouts/DashboardLayout'
import { ChatPage } from './features/chat/pages/ChatPage'
import { ConversationPage } from './features/conversation/pages/ConversationPage'
import { PlansPage } from './features/plans/pages/PlansPage'
import { RecommendationsPage } from './features/recommendations/pages/RecommendationsPage'
import { SettingsPage } from './features/dashboard/pages/SettingsPage'
import { Navigate, Route, Routes } from 'react-router'
import { QueryClient, QueryClientProvider, QueryCache, MutationCache } from '@tanstack/react-query';
import { ProtectedRoute, PublicRoute } from './features/auth/components/ProtectedRoute';
import type { ApiError } from './features/auth/types';
import useDarkMode from './hooks/useDarkMode';
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: (failureCount, error) => {
        const apiError = error as ApiError;
        if (apiError?.status === 401) return false;
        return failureCount < 1;
      },
    },
  },
  queryCache: new QueryCache({
    onError: (error) => {
      const apiError = error as ApiError;
      if (apiError?.status === 401) {
        if (!window.location.pathname.startsWith('/login')) {
          window.location.href = '/login';
        }
      }
    },
  }),
  mutationCache: new MutationCache({
    onError: (error) => {
      const apiError = error as ApiError;
      if (apiError?.status === 401) {
        if (!window.location.pathname.startsWith('/login')) {
          window.location.href = '/login';
        }
      }
    },
  }),
});
function App() {
  useDarkMode();
  return (
      <QueryClientProvider client={queryClient}>
        <Routes>
          <Route path="/" element={<Navigate replace to="/chat" />} />
          <Route element={<PublicRoute />}>
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />
          </Route>
          <Route element={<ProtectedRoute />}>
            <Route path="/dashboard" element={<DashboardLayout />}>
              <Route index element={<Navigate replace to="/chat" />} />
              <Route path="planes" element={<PlansPage />} />
              <Route path="recomendados" element={<RecommendationsPage />} />
              <Route path="ajustes" element={<SettingsPage />} />
            </Route>
            <Route path="/chat" element={<DashboardLayout />}>
              <Route index element={<ChatPage />} />
              <Route path=":id" element={<ConversationPage />} />
            </Route>
          </Route>
          <Route path="*" element={<Navigate replace to="/chat" />} />
        </Routes>
      </QueryClientProvider>
  )
}
export default App
