import { useQuery } from '@tanstack/react-query';
import type { ApiError } from '../types';

const API_URL = import.meta.env.VITE_API_URL;

interface AuthCheckResponse {
  userId: string;
}

async function checkAuthSession(): Promise<AuthCheckResponse> {
  const response = await fetch(`${API_URL}/auth/me`, {
    credentials: 'include',
  });

  const isJson = response.headers.get('content-type')?.includes('application/json');
  const data = isJson ? await response.json() : null;

  if (!response.ok) {
    throw { ...(data || {}), status: response.status } as ApiError;
  }

  return data as AuthCheckResponse;
}

export function useAuthCheck() {
  return useQuery<AuthCheckResponse, ApiError>({
    queryKey: ['auth', 'session'],
    queryFn: checkAuthSession,
    retry: false,
    staleTime: 5 * 60 * 1000,
  });
}
