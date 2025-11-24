import { useEffect, useMemo, useState } from 'react'
import { Filter, Search, RefreshCcw } from 'lucide-react'
import { TruckCard } from '../components/TruckCard'
import { TrucksAPI } from '../lib/api'
import type { TruckFilters, TruckListing } from '../types'

const conditionOptions = ['Like New', 'Excellent', 'Very Good', 'Work Ready']
const stateOptions = ['AL', 'AZ', 'CA', 'CO', 'FL', 'GA', 'IL', 'NC', 'NY', 'OH', 'OK', 'PA', 'TN', 'TX', 'WA']
const sortOptions = [
  { value: 'newest', label: 'Newest arrivals' },
  { value: 'price-asc', label: 'Price: Low → High' },
  { value: 'price-desc', label: 'Price: High → Low' }
]
const numericFilterKeys = ['minYear', 'maxYear', 'minPrice', 'maxPrice', 'maxMileage', 'limit'] as const
type NumericFilterKey = (typeof numericFilterKeys)[number]
const numericKeySet = new Set<keyof TruckFilters>(numericFilterKeys)
const isNumericKey = (key: keyof TruckFilters): key is NumericFilterKey => numericKeySet.has(key)

export function TrucksPage() {
  const [filters, setFilters] = useState<TruckFilters>({ sort: 'newest' })
  const [trucks, setTrucks] = useState<TruckListing[]>([])
  const [isLoading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    let mounted = true
    setLoading(true)
    setError(null)

    TrucksAPI.list(filters)
      .then((data) => {
        if (mounted) setTrucks(data)
      })
      .catch((err) => {
        if (mounted) setError(err.message || 'Unable to load trucks')
      })
      .finally(() => {
        if (mounted) setLoading(false)
      })

    return () => {
      mounted = false
    }
  }, [JSON.stringify(filters)])

  const summaryText = useMemo(() => {
    const segments = []
    if (filters.q) segments.push(`matching “${filters.q}”`)
    if (filters.state) segments.push(`located in ${filters.state}`)
    if (filters.condition) segments.push(filters.condition)
    if (filters.maxMileage) segments.push(`under ${new Intl.NumberFormat().format(filters.maxMileage)} miles`)
    return segments.length ? segments.join(', ') : 'all premium-ready units'
  }, [filters])

  const updateFilter = (key: keyof TruckFilters, value?: string | number) => {
    setFilters((prev) => {
      const next = { ...prev }
      if (value === undefined || value === '' || value === null) {
        delete next[key]
      } else {
        const normalized = isNumericKey(key) ? Number(value) : String(value)
        ;(next as Record<string, string | number>)[key as string] = normalized
      }
      return next
    })
  }

  const resetFilters = () => setFilters({ sort: 'newest' })

  return (
    <div className="mx-auto max-w-6xl px-6 py-16">
      <div className="mb-10 flex flex-col gap-4 text-center">
        <p className="text-xs uppercase tracking-[0.4em] text-orange-300">TAG Marketplace</p>
        <h1 className="text-4xl font-semibold text-white">Curated trucks vetted for owner-operators</h1>
        <p className="text-base text-slate-300">
          Late-model sleepers, heavy-haul specs, and daycabs with transparent reconditioning records.
        </p>
      </div>

      <section className="rounded-[32px] border border-white/10 bg-slate-900/70 p-6 shadow-2xl shadow-black/40 backdrop-blur">
        <div className="grid gap-4 md:grid-cols-[1.5fr_1fr]">
          <label className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white">
            <Search size={18} className="text-orange-300" />
            <input
              className="w-full bg-transparent text-white placeholder:text-slate-400 focus:outline-none"
              placeholder="Search by make, model, lane..."
              value={filters.q ?? ''}
              onChange={(event) => updateFilter('q', event.target.value)}
            />
          </label>

          <label className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white">
            <Filter size={18} className="text-orange-300" />
            <select
              className="w-full bg-transparent text-white focus:outline-none"
              value={filters.sort ?? 'newest'}
              onChange={(event) => updateFilter('sort', event.target.value)}
            >
              {sortOptions.map((option) => (
                <option key={option.value} value={option.value} className="text-slate-900">
                  {option.label}
                </option>
              ))}
            </select>
          </label>
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-2">
          {conditionOptions.map((condition) => {
            const active = filters.condition === condition
            return (
              <button
                key={condition}
                type="button"
                onClick={() => updateFilter('condition', active ? undefined : condition)}
                className={[
                  'rounded-full border px-4 py-2 text-xs font-semibold transition',
                  active
                    ? 'border-orange-400 bg-orange-400/20 text-orange-200'
                    : 'border-white/10 bg-white/5 text-slate-100 hover:border-white/30'
                ].join(' ')}
              >
                {condition}
              </button>
            )
          })}
        </div>

        <div className="mt-6 grid gap-4 md:grid-cols-4">
          <SelectField
            label="State"
            value={filters.state ?? ''}
            onChange={(value) => updateFilter('state', value || undefined)}
            options={stateOptions}
            placeholder="All states"
          />
          <NumberField
            label="Min price"
            value={filters.minPrice ?? ''}
            onChange={(value) => updateFilter('minPrice', value)}
            placeholder="100,000"
          />
          <NumberField
            label="Max price"
            value={filters.maxPrice ?? ''}
            onChange={(value) => updateFilter('maxPrice', value)}
            placeholder="250,000"
          />
          <NumberField
            label="Max mileage"
            value={filters.maxMileage ?? ''}
            onChange={(value) => updateFilter('maxMileage', value)}
            placeholder="350,000"
          />
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 text-sm text-slate-300">
          <p>
            Showing{' '}
            <span className="font-semibold text-white">
              {isLoading ? '—' : trucks.length ? trucks.length : '0'}
            </span>{' '}
            listings {summaryText}
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="inline-flex items-center gap-2 rounded-full border border-white/10 px-4 py-2 text-xs font-semibold text-white transition hover:border-white hover:bg-white/10"
          >
            <RefreshCcw size={14} /> Reset
          </button>
        </div>
      </section>

      <section className="mt-10">
        {isLoading ? (
          <div className="rounded-3xl border border-white/10 bg-white/5 p-12 text-center text-slate-200">
            Loading premium listings...
          </div>
        ) : error ? (
          <div className="rounded-3xl border border-rose-400/40 bg-rose-500/10 p-8 text-center text-rose-100">
            {error}
          </div>
        ) : trucks.length ? (
          <div className="grid gap-6 md:grid-cols-2">
            {trucks.map((truck) => (
              <TruckCard key={truck.id} truck={truck} />
            ))}
          </div>
        ) : (
          <div className="rounded-3xl border border-white/10 bg-white/5 p-12 text-center text-slate-200">
            No trucks match those filters. Try broadening your search or call recruiting at (972) 707-5002.
          </div>
        )}
      </section>
    </div>
  )
}

type SelectFieldProps = {
  label: string
  value: string
  onChange: (value: string) => void
  options: string[]
  placeholder?: string
}

function SelectField({ label, value, onChange, options, placeholder }: SelectFieldProps) {
  return (
    <label className="text-sm font-semibold text-white">
      {label}
      <select
        className="mt-2 w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-2 text-sm text-white focus:border-orange-400 focus:bg-slate-900/40 focus:outline-none"
        value={value}
        onChange={(event) => onChange(event.target.value)}
      >
        <option value="" className="text-slate-900">
          {placeholder ?? 'Any'}
        </option>
        {options.map((option) => (
          <option key={option} value={option} className="text-slate-900">
            {option}
          </option>
        ))}
      </select>
    </label>
  )
}

type NumberFieldProps = {
  label: string
  value: string | number
  onChange: (value: string) => void
  placeholder?: string
}

function NumberField({ label, value, onChange, placeholder }: NumberFieldProps) {
  return (
    <label className="text-sm font-semibold text-white">
      {label}
      <input
        type="number"
        inputMode="numeric"
        className="mt-2 w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-2 text-sm text-white focus:border-orange-400 focus:bg-slate-900/40 focus:outline-none"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
      />
    </label>
  )
}
