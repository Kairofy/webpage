import { apiClient } from "@/shared/lib/api/client"
import type { DashboardSummary } from "../../dto/dashboard.dto"
import type { DashboardService } from "../dashboard.service"

interface DashboardResponse {
  nickname?: string
  display_name?: string
  avatar_url?: string | null
  avatarUrl?: string | null
}

export class DashboardServiceImpl implements DashboardService {
  async getSummary(): Promise<DashboardSummary> {
    const data = await apiClient.get<DashboardResponse>("/users/dashboard")

    return {
      nickname: data.nickname ?? data.display_name ?? "Viajero",
      avatarUrl: data.avatar_url ?? data.avatarUrl ?? null,
    }
  }
}
