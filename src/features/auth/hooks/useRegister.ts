import { useMutation } from '@tanstack/react-query';
import type { ApiError } from '@/shared/lib/api/errors';
import type { RegistrationRequest, RegistrationResponse } from '../dto/registration.dto';
import type { ResendOtpResponse, VerifyOtpRequest } from '../dto/verify-otp.dto';
import { authService } from '../services/auth.binding';

export function useRegister() {
  return useMutation<RegistrationResponse, ApiError, RegistrationRequest>({
    mutationFn: (data) => authService.register(data),
  });
}

export function useVerifyOtp() {
  return useMutation<void, ApiError, VerifyOtpRequest>({
    mutationFn: (data) => authService.verifyOtp(data),
  });
}

export function useResendOtp() {
  return useMutation<ResendOtpResponse, ApiError>({
    mutationFn: () => authService.resendOtp(),
  });
}
