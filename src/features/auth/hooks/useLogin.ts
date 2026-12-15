import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useNavigate } from '@tanstack/react-router';
import type { ApiError } from '@/shared/lib/api/errors';
import type { LoginRequest, LoginResponse } from '../dto/login.dto';
import { authService } from '../services/auth.binding';

export function useLogin() {
  const queryClient = useQueryClient();

  return useMutation<LoginResponse, ApiError, LoginRequest>({
    mutationFn: (data) => authService.login(data),
    onSuccess: (data) => {
      if (data?.user) {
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
    mutationFn: () => authService.logout(),
    onSuccess: () => {
      queryClient.clear();
      void navigate({ to: '/login' });
    },
    onError: () => {
      queryClient.clear();
      void navigate({ to: '/login' });
    }
  });
}
