import { queryOptions } from "@tanstack/react-query"
import { authService } from "../services/auth.binding"

export const authKeys = {
  all: () => ["auth"] as const,
  session: () => ["auth", "session"] as const,
}

export function authSessionQuery() {
  return queryOptions({
    queryKey: authKeys.session(),
    queryFn: () => authService.getSession(),
    retry: false,
    staleTime: 5 * 60 * 1000,
  })
}
