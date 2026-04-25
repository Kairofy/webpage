import { useMutation } from '@tanstack/react-query';
import type { RegistrationRequest, RegistrationResponse, ApiError } from '../types';

const API_URL = 'https://mshhq829-3000.use2.devtunnels.ms'

async function registerUser(data: RegistrationRequest): Promise<RegistrationResponse> {
  const response = await fetch(`${API_URL}/auth/register`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(data),
  });

  const responseData = await response.json();

  if (!response.ok) {
    throw responseData as ApiError;
  }

  return responseData as RegistrationResponse;
}

export function useRegister() {
  return useMutation<RegistrationResponse, ApiError, RegistrationRequest>({
    mutationFn: registerUser,
  });
}
