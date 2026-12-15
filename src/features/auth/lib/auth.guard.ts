import { AuthenticationError } from "@/shared/lib/api/errors"

export function isAuthenticationError(error: unknown): boolean {
  return error instanceof AuthenticationError
}
