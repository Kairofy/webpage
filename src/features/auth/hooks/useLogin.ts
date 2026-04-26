import { useMutation, useQueryClient } from '@tanstack/react-query';
import type { LoginRequest, LoginResponse, ApiError } from '../types';

const API_URL = import.meta.env.VITE_API_URL;

async function loginUser(data: LoginRequest): Promise<LoginResponse> {
  const response = await fetch(`${API_URL}/auth/login`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(data),
    credentials: 'include',
  });

  const isJson = response.headers.get('content-type')?.includes('application/json');
  const responseData = isJson ? await response.json() : null;

  if (!response.ok) {
    throw (responseData || { detail: 'Error en el inicio de sesión' }) as ApiError;
  }

  return (responseData || {}) as LoginResponse;
}

export function useLogin() {
  const queryClient = useQueryClient();

  return useMutation<LoginResponse, ApiError, LoginRequest>({
    mutationFn: loginUser,
    onSuccess: (data) => {
      if (data.user) {
        queryClient.setQueryData(['user'], data.user);
      }
      localStorage.setItem('is_authenticated', 'true');
    },
  });
}
