import { useQuery } from '@tanstack/react-query';
import type { DashboardSummary } from '../types';
import type { ApiError } from '../../auth/types';

// Simulamos respuesta exitosa para el prototipo
async function fetchDashboardMock(): Promise<DashboardSummary> {
  await new Promise(r => setTimeout(r, 400));
  return {
    nickname: 'Viajero',
    // ... otros campos si son necesarios para types.ts
  } as DashboardSummary;
}

export function useDashboard() {
  return useQuery<DashboardSummary, ApiError>({
    queryKey: ['dashboard'],
    queryFn: fetchDashboardMock,
  });
}
