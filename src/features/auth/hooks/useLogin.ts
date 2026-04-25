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
    // Importante para que el navegador guarde las cookies HTTPOnly
    credentials: 'include',
  });

  const responseData = await response.json();

  if (!response.ok) {
    throw responseData as ApiError;
  }

  return responseData as LoginResponse;
}

export function useLogin() {
  const queryClient = useQueryClient();

  return useMutation<LoginResponse, ApiError, LoginRequest>({
    mutationFn: loginUser,
    onSuccess: (data) => {
      // Guardamos la info del usuario en el cache de React Query
      queryClient.setQueryData(['user'], data.user);
      // Opcional: Guardar una bandera en localStorage para saber si estamos logueados
      // ya que no podemos leer las cookies HTTPOnly desde JS.
      localStorage.setItem('is_authenticated', 'true');
    },
  });
}
