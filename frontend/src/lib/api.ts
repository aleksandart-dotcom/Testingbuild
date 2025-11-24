import type { ApplicationPayload, TruckFilters, TruckListing } from '../types'

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL ?? 'http://localhost:4000/api'

const toQueryString = (filters: TruckFilters = {}) => {
  const params = new URLSearchParams()

  Object.entries(filters).forEach(([key, value]) => {
    if (value === undefined || value === null || value === '') return
    params.append(key, String(value))
  })

  return params.toString()
}

async function fetchJSON<T>(path: string, init?: RequestInit): Promise<T> {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    headers: {
      'Content-Type': 'application/json'
    },
    ...init
  })

  if (!response.ok) {
    const message = await response.text()
    throw new Error(message || 'Request failed')
  }

  return response.json() as Promise<T>
}

export const TrucksAPI = {
  async list(filters: TruckFilters = {}): Promise<TruckListing[]> {
    const query = toQueryString(filters)
    const path = query ? `/trucks?${query}` : '/trucks'
    return fetchJSON<TruckListing[]>(path)
  },
  async featured(): Promise<TruckListing[]> {
    return this.list({ limit: 3, sort: 'newest' })
  },
  async get(idOrSlug: string | number): Promise<TruckListing> {
    return fetchJSON<TruckListing>(`/trucks/${idOrSlug}`)
  }
}

export const ApplicationsAPI = {
  async submit(payload: ApplicationPayload) {
    return fetchJSON<{ id: number; submittedAt: string }>('/applications', {
      method: 'POST',
      body: JSON.stringify(payload)
    })
  }
}

export const HealthAPI = {
  async check() {
    return fetchJSON<{ status: string; timestamp: string }>('/health')
  }
}
