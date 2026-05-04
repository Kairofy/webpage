export type Coordinates = { lat: number; lng: number }
export type MapBounds = { north: number; south: number; east: number; west: number }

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
