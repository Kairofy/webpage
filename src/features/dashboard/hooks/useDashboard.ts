import { useQuery } from '@tanstack/react-query';
import type { DashboardSummary } from '../types';
import type { ApiError } from '../../auth/types';

const API_URL = import.meta.env.VITE_API_URL;

async function fetchDashboard(): Promise<DashboardSummary> {
  const response = await fetch(`${API_URL}/users/dashboard`, {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
    },
    credentials: 'include',
  });

  const responseData = await response.json();

  if (!response.ok) {
    throw responseData as ApiError;
  }

  return responseData as DashboardSummary;
}

export function useDashboard() {
  return useQuery<DashboardSummary, ApiError>({
    queryKey: ['dashboard'],
    queryFn: fetchDashboard,
  });
}
