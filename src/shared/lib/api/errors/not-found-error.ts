import type { ApiProblem } from "../problem"
import { ApiError } from "./api-error"

export class NotFoundError extends ApiError {
  override isMissing(): boolean {
    return true
  }

  constructor(problem: ApiProblem | null) {
    super(404, problem)
    this.name = "NotFoundError"
  }
}
