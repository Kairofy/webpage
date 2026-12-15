import { describe, expect, it } from 'vitest'
import type { PlanContentDto } from './types'
import { getStopsAsLineString } from './utils'

function makePlan(overrides: Partial<PlanContentDto> = {}): PlanContentDto {
  return {
    id: 'plan-1',
    title: 'Plan',
    duration_days: 1,
    budget_currency: 'COP',
    days: [
      {
        day_number: 1,
        stops: [
          { stop_order: 2, name: 'Second', category: 'cafe', lat: 5.1, lng: -75.5 },
          { stop_order: 1, name: 'First', category: 'park', lat: 5.0, lng: -75.4 },
          { stop_order: 3, name: 'No coords', category: 'other' },
        ],
      },
    ],
    ...overrides,
  }
}

describe('getStopsAsLineString', () => {
  it('connects valid stops in stop_order order when no route geojson exists', () => {
    const result = getStopsAsLineString(makePlan())

    expect(result.type).toBe('FeatureCollection')
    expect(result.features).toHaveLength(1)
    expect(result.features[0].geometry).toEqual({
      type: 'LineString',
      coordinates: [
        [-75.4, 5.0],
        [-75.5, 5.1],
      ],
    })
  })

  it('prefers backend geojson routes over fallback stop lines', () => {
    const route = {
      type: 'LineString' as const,
      coordinates: [
        [-75.6, 5.2],
        [-75.7, 5.3],
      ] as [number, number][],
    }
    const result = getStopsAsLineString(
      makePlan({
        days: [
          {
            day_number: 1,
            stops: [],
            route: { geojson: route },
          },
        ],
      }),
    )

    expect(result.features).toEqual([
      {
        type: 'Feature',
        geometry: route,
        properties: {},
      },
    ])
  })
})
