import { describe, expect, it } from "vitest"
import { PLANS_PAGE_SIZE } from "../constants"
import { plansGetAllQuery, plansKeys, plansPageParams } from "./plans.queries"

describe("plans queries", () => {
  it("builds pagination params from a 1-based page", () => {
    expect(plansPageParams(1)).toEqual({ limit: PLANS_PAGE_SIZE, offset: 0 })
    expect(plansPageParams(3)).toEqual({ limit: PLANS_PAGE_SIZE, offset: PLANS_PAGE_SIZE * 2 })
  })

  it("builds query options with a stable key and query function", () => {
    const params = { limit: 2, offset: 4 }
    const query = plansGetAllQuery(params)

    expect(query.queryKey).toEqual(plansKeys.getAll(params))
    expect(query.queryKey).toEqual(["plans", "getAll", params])
    expect(query.queryFn).toBeTypeOf("function")
  })
})
