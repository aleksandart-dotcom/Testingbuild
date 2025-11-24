export type TruckListing = {
  id: number
  slug: string
  title: string
  make: string
  model: string
  year: number
  price: number
  mileage: number
  powertrain?: string
  drivetrain?: string
  exterior_color?: string
  location_city?: string
  location_state?: string
  condition?: string
  description?: string
  photo_url?: string
  tags?: string[]
  specs?: Record<string, string>
  created_at?: string
}

export type TruckFilters = {
  q?: string
  minYear?: number
  maxYear?: number
  minPrice?: number
  maxPrice?: number
  maxMileage?: number
  condition?: string
  state?: string
  sort?: 'newest' | 'price-asc' | 'price-desc'
  limit?: number
}

export type ApplicationPayload = {
  firstName: string
  lastName: string
  email: string
  phone: string
  experienceYears?: number | ''
  equipmentType?: string
  preferredFreight?: string
  homeBase?: string
  message?: string
}
