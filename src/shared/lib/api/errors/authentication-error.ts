import type { ApiProblem } from "../problem"
import { ApiError } from "./api-error"

export class AuthenticationError extends ApiError {
  constructor(problem: ApiProblem | null) {
    super(401, problem)
    this.name = "AuthenticationError"
  }
}
