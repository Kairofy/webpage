import { Navigate, Outlet } from 'react-router';

export const ProtectedRoute = () => {
  const isAuthenticated = localStorage.getItem('is_authenticated') === 'true';

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return <Outlet />;
};

export const PublicRoute = () => {
  const isAuthenticated = localStorage.getItem('is_authenticated') === 'true';

  if (isAuthenticated) {
    return <Navigate to="/dashboard" replace />;
  }

  return <Outlet />;
};
