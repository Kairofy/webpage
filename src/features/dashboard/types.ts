export interface UserProfile {
  nickname: string;
  avatarUrl: string | null;
}

export interface RecentConversation {
  id: string;
  title: string;
  status?: string;
  last_message_at?: string;
}

export interface Recommendation {
  id: string;
  title: string;
  subtitle: string;
  imageUrl?: string;
}

export interface LatestPlan {
  id: string;
  title: string;
  stops_count: number;
  created_at: string;
  imageUrl?: string;
}

export interface DashboardSummary extends UserProfile {
  recent_conversations?: RecentConversation[];
  recommendations?: Recommendation[];
  latest_plan?: LatestPlan;
}
