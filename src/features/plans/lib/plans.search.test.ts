import { describe, expect, it } from "vitest"
import { parsePlansSearch } from "./plans.search"

describe("parsePlansSearch", () => {
  it("defaults to page 1", () => {
    expect(parsePlansSearch({})).toEqual({ page: 1 })
    expect(parsePlansSearch({ page: "abc" })).toEqual({ page: 1 })
    expect(parsePlansSearch({ page: "0" })).toEqual({ page: 1 })
    expect(parsePlansSearch({ page: "-2" })).toEqual({ page: 1 })
  })

  it("parses a positive integer page", () => {
    expect(parsePlansSearch({ page: "3" })).toEqual({ page: 3 })
    expect(parsePlansSearch({ page: 2 })).toEqual({ page: 2 })
  })
})
