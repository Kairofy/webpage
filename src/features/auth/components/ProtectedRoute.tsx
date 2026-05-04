import { useEffect } from 'react';
import { Outlet, useNavigate } from 'react-router';
import { useAuthCheck } from '../hooks/useAuthCheck';

export const ProtectedRoute = () => {
  const navigate = useNavigate();
  const { isLoading, isError } = useAuthCheck();

  useEffect(() => {
    if (isError) {
      navigate('/login', { replace: true });
    }
  }, [isError, navigate]);

  if (isLoading || isError) return null;

  return <Outlet />;
};

export const PublicRoute = () => {
  return <Outlet />;
};
