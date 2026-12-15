import type { ApiProblem } from "../problem"
import { ApiError } from "./api-error"

export class ValidationError extends ApiError {
  constructor(problem: ApiProblem | null) {
    super(422, problem)
    this.name = "ValidationError"
  }
}
