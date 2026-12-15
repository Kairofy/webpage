import { describe, expect, it } from "vitest"
import { getProblemMessage } from "./get-problem-message"
import { ApiError } from "./api-error"

describe("getProblemMessage", () => {
  it("prefers detail, then title, then fallback", () => {
    expect(
      getProblemMessage(
        new ApiError(400, {
          type: "about:blank",
          title: "Bad Request",
          detail: "Email inválido",
        }),
        "Error",
      ),
    ).toBe("Email inválido")

    expect(
      getProblemMessage(
        new ApiError(400, { type: "about:blank", title: "Bad Request", detail: "  " }),
        "Error",
      ),
    ).toBe("Bad Request")

    expect(getProblemMessage(new ApiError(400, null), "Error")).toBe("Error")
  })
})
