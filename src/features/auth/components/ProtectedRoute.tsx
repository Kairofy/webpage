import { useEffect } from 'react';
import { Outlet, useNavigate } from '@tanstack/react-router';
import { useAuthCheck } from '../hooks/useAuthCheck';

export const ProtectedRoute = () => {
  const navigate = useNavigate();
  const { isLoading, isError } = useAuthCheck();

  useEffect(() => {
    if (isError) {
      void navigate({ to: '/login', replace: true });
    }
  }, [isError, navigate]);

  if (isLoading || isError) return null;

  return <Outlet />;
};
