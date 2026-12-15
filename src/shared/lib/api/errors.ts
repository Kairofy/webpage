import { toProblem, type ApiProblem } from "./problem"

export class ApiError extends Error {
  readonly status: number | null
  readonly problem: ApiProblem | null

  constructor(message: string, status: number | null, problem: ApiProblem | null) {
    super(message)
    this.name = "ApiError"
    this.status = status
    this.problem = problem
  }

  isMissing(): boolean {
    return false
  }
}

export class NotFoundError extends ApiError {
  override isMissing(): boolean {
    return true
  }

  constructor(message: string, problem: ApiProblem | null) {
    super(message, 404, problem)
    this.name = "NotFoundError"
  }
}

export class ValidationError extends ApiError {
  constructor(message: string, problem: ApiProblem | null) {
    super(message, 422, problem)
    this.name = "ValidationError"
  }
}

export class ServerError extends ApiError {
  constructor(message: string, status: number, problem: ApiProblem | null) {
    super(message, status, problem)
    this.name = "ServerError"
  }
}

export type ApiErrorSource = {
  status: number
  statusText: string
  body: string
  path: string
}

export function apiErrorFrom(source: ApiErrorSource): ApiError {
  const { status, statusText, body, path } = source
  const message = `API ${status} ${statusText}${body ? `: ${body}` : ""} - ${path}`
  const problem = toProblem(body)

  if (status === 404) return new NotFoundError(message, problem)
  if (status === 422) return new ValidationError(message, problem)
  if (status >= 500) return new ServerError(message, status, problem)
  return new ApiError(message, status, problem)
}
