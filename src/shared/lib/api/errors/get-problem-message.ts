import type { ApiError } from "./api-error"

export function getProblemMessage(error: ApiError, fallback: string): string {
  const detail = error.problem?.detail
  if (typeof detail === "string" && detail.trim()) return detail

  const title = error.problem?.title
  if (typeof title === "string" && title.trim()) return title

  return fallback
}
