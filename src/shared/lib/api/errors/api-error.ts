import type { ApiProblem } from "../problem"

export class ApiError extends Error {
  readonly status: number | null
  readonly problem: ApiProblem | null

  constructor(status: number | null, problem: ApiProblem | null) {
    super()
    this.name = "ApiError"
    this.status = status
    this.problem = problem
  }

  isMissing(): boolean {
    return false
  }
}
