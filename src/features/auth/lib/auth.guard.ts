import { ApiError } from "@/shared/lib/api/errors"

export function isAuthenticationError(error: unknown): boolean {
  return error instanceof ApiError && (error.status === 401 || error.status === 404)
}
