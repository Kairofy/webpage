export type ApiFieldError = {
  field?: string
  code?: string
  message?: string
  detail?: string
  pointer?: string
  path?: string
}

export type ApiProblem = {
  status: number
  type?: string
  title?: string
  instance?: string
  code?: string
  detail?: string | null
  errors?: ApiFieldError[] | null
  retry_after?: number
  requires_verification?: boolean
  "conflicting-field"?: string
  [key: string]: unknown
}

export function toProblem(body: string): ApiProblem | null {
  if (!body) return null

  try {
    const value: unknown = JSON.parse(body)
    if (
      typeof value === "object" &&
      value !== null &&
      !Array.isArray(value) &&
      typeof (value as { status?: unknown }).status === "number"
    ) {
      return value as ApiProblem
    }
  } catch {
    return null
  }

  return null
}
