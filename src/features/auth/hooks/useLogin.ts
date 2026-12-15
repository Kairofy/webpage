import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useNavigate } from '@tanstack/react-router';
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
    throw { ...(responseData || {}), status: response.status, detail: responseData?.detail || 'Error en el inicio de sesión' } as ApiError;
  }

  return (responseData || {}) as LoginResponse;
}

async function logoutUser(): Promise<void> {
  const response = await fetch(`${API_URL}/auth/logout`, {
    method: 'POST',
    credentials: 'include',
  });

  if (!response.ok) {
    const isJson = response.headers.get('content-type')?.includes('application/json');
    const responseData = isJson ? await response.json() : null;
    throw { ...(responseData || {}), status: response.status } as ApiError;
  }
}

export function useLogin() {
  const queryClient = useQueryClient();

  return useMutation<LoginResponse, ApiError, LoginRequest>({
    mutationFn: loginUser,
    onSuccess: (data) => {
      // Si el login devuelve el perfil del usuario, primamos el caché del dashboard
      // para evitar el estado de carga inicial al redirigir.
      if (data.user) {
        queryClient.setQueryData(['dashboard'], {
          nickname: data.user.nickname,
          avatarUrl: data.user.avatar_url,
        });
      }
    },
  });
}

export function useLogout() {
  const queryClient = useQueryClient();
  const navigate = useNavigate();

  return useMutation<void, ApiError>({
    mutationFn: logoutUser,
    onSuccess: () => {
      queryClient.clear();
      void navigate({ to: '/login' });
    },
    onError: () => {
      // Incluso si falla la petición al servidor (ej. cookie ya expiró),
      // limpiamos el cliente y redirigimos.
      queryClient.clear();
      void navigate({ to: '/login' });
    }
  });
}
