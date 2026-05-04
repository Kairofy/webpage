import { useMutation } from '@tanstack/react-query';
import type { RegistrationRequest, RegistrationResponse, VerifyOtpRequest, ResendOtpResponse, ApiError } from '../types';

const API_URL = import.meta.env.VITE_API_URL;

async function registerUser(data: RegistrationRequest): Promise<RegistrationResponse> {
  const response = await fetch(`${API_URL}/auth/register`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(data),
    credentials: 'include',
  });

  const responseData = await response.json();

  if (!response.ok) {
    throw responseData as ApiError;
  }

  return responseData as RegistrationResponse;
}

async function verifyOtp(data: VerifyOtpRequest): Promise<void> {
  const response = await fetch(`${API_URL}/auth/register/verify`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(data),
    credentials: 'include',
  });

  if (!response.ok) {
    const responseData = await response.json();
    throw responseData as ApiError;
  }
}

async function resendOtp(): Promise<ResendOtpResponse> {
  const response = await fetch(`${API_URL}/auth/register/resend`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    credentials: 'include',
  });

  const responseData = await response.json();

  if (!response.ok) {
    throw responseData as ApiError;
  }

  return responseData as ResendOtpResponse;
}

export function useRegister() {
  return useMutation<RegistrationResponse, ApiError, RegistrationRequest>({
    mutationFn: registerUser,
  });
}

export function useVerifyOtp() {
  return useMutation<void, ApiError, VerifyOtpRequest>({
    mutationFn: verifyOtp,
  });
}

export function useResendOtp() {
  return useMutation<ResendOtpResponse, ApiError>({
    mutationFn: resendOtp,
  });
}
