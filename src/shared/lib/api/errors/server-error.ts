import type { ApiProblem } from "../problem"
import { ApiError } from "./api-error"

export class ServerError extends ApiError {
  constructor(status: number, problem: ApiProblem | null) {
    super(status, problem)
    this.name = "ServerError"
  }
}
