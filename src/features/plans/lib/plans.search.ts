import type { PlansSearch } from "../dto/plans-search.dto"

export function parsePlansSearch(search: Record<string, unknown>): PlansSearch {
  const page = Number(search.page)
  return { page: Number.isInteger(page) && page > 0 ? page : 1 }
}
