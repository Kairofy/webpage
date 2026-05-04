export type Coordinates = { lat: number; lng: number }
export type MapBounds = { north: number; south: number; east: number; west: number }

// ── API types (snake_case, matches BFF openapi) ──────────────────────────────

export type PlanStopApi = {
  stop_order: number
  name: string
  category: string
  description?: string | null
  estimated_price_cop?: number | null
  arrival_time?: string | null
  departure_time?: string | null
  duration_minutes?: number | null
  rating?: number | null
  lat?: number | null
  lng?: number | null
  place_id?: string | null
  address?: string | null
  google_maps_url?: string | null
  image_url?: string | null
}

export type PlanDayApi = {
  day_number: number
  total_budget_cop?: number | null
  stops: PlanStopApi[]
  budget_breakdown?: { category: string; stop_name?: string | null; amount_cop?: number | null }[]
  route?: {
    source?: string | null
    distance_km?: number | null
    duration_minutes?: number | null
    encoded_polyline?: string | null
    google_maps_url?: string | null
    geojson?: {
      type: 'LineString'
      coordinates: [number, number][]
    } | null
  } | null}

export type PlanContentDto = {
  id: string
  title: string
  description?: string | null
  duration_days: number
  total_budget_cop?: number | null
  budget_currency: string
  party_size?: number | null
  total_budget_group_cop?: number | null
  map_center?: Coordinates | null
  map_bounds?: MapBounds | null
  days: PlanDayApi[]
  is_persisted?: boolean
}

export type PlanCardApi = {
  id: string
  title: string
  duration_days: number
  budget_total: number
  budget_currency: string
  created_at: string
  is_persisted?: boolean
}

// ── Legacy UI types (kept for backwards compat with PlanMap internals) ────────

export type ExternalLinks = {
  googleMaps: string
  streetView: string
  placeId: string
}

export type FoodDetail = {
  restaurantName: string
  cuisine: string
  mealType: 'desayuno' | 'almuerzo' | 'cena' | 'snack' | 'cafe'
  details: string
}

export type HotelOption = {
  name: string
  stars: number
  pricePerNight: number
  details: string
}

export type LodgingDetail = {
  nights: number
  recommendedOption: number
  hotelOptions: HotelOption[]
}

export type TransportDetail = {
  mode: 'walking' | 'bus' | 'taxi' | 'car' | 'bicycle' | 'cable_car'
  fromStopOrder: number
  toStopOrder: number
  details: string
  alternatives?: { mode: string; cost: number; details: string }[]
}

export type ActivityDetail = {
  ticketRequired: boolean
  details: string
}

export type PlanStop = {
  order: number
  name: string
  description: string
  category: 'cultural' | 'nature' | 'food' | 'lodging' | 'activity'
  coordinates: Coordinates
  address: string
  estimatedDuration: { minutes: number }
  cost: { currency: string; amount: number }
  imageUrl: string
  tips?: string
  externalLinks: ExternalLinks
  scheduledAt: { day: number; startTime: string; endTime: string }
  foodDetail?: FoodDetail
  lodgingDetail?: LodgingDetail
  transportDetail?: TransportDetail
  activityDetail?: ActivityDetail
}

export type RouteSegment = {
  fromStopOrder: number
  toStopOrder: number
  transportMode: string
  distanceKm: number
  durationMinutes: number
  polyline: string
}

export type Plan = {
  id: string
  title: string
  description?: string
  summary: string
  duration: { days: number; totalHours: number }
  isLocalUser: boolean
  includesLodging: boolean
  budget: {
    currency: string
    total: number
    breakdown: {
      transport: number
      food: number
      accommodation: number
      activities: number
    }
  }
  stops: PlanStop[]
  route: {
    encodedPolyline: string
    totalDistanceKm: number
    totalDurationMinutes: number
    segments: RouteSegment[]
  }
  mapBounds: MapBounds
  mapCenter: Coordinates
  createdAt: string
}
