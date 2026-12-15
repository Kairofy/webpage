import { parseProblem } from "../problem"
import { ApiError } from "./api-error"
import { AuthenticationError } from "./authentication-error"
import { NotFoundError } from "./not-found-error"
import { ServerError } from "./server-error"
import { ValidationError } from "./validation-error"

export function apiErrorFrom(status: number, body: string): ApiError {
  const problem = parseProblem(body)

  if (status === 401) return new AuthenticationError(problem)
  if (status === 404) return new NotFoundError(problem)
  if (status === 422) return new ValidationError(problem)
  if (status >= 500) return new ServerError(status, problem)
  return new ApiError(status, problem)
}
