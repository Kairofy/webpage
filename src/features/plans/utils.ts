import type { PlanContentDto } from './types'

export function getStopsAsLineString(plan: PlanContentDto) {
  // If we have GeoJSON from the backend, use it
  const geojsonRoutes = plan.days
    .map((d) => d.route?.geojson)
    .filter((g): g is NonNullable<typeof g> => g != null)

  if (geojsonRoutes.length > 0) {
    return {
      type: 'FeatureCollection' as const,
      features: geojsonRoutes.map((g) => ({
        type: 'Feature' as const,
        geometry: g,
        properties: {},
      })),
    }
  }

  // Fallback to connecting dots
  const allStops = plan.days
    .flatMap((d) => d.stops)
    .filter((s) => s.lat != null && s.lng != null)
    .sort((a, b) => a.stop_order - b.stop_order)

  return {
    type: 'FeatureCollection' as const,
    features: [
      {
        type: 'Feature' as const,
        geometry: {
          type: 'LineString' as const,
          coordinates: allStops.map((s) => [s.lng!, s.lat!]),
        },
        properties: {},
      },
    ],
  }
}
