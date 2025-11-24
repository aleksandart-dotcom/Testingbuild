import { MapPin, Gauge, DollarSign } from 'lucide-react'
import type { TruckListing } from '../types'

type Props = {
  truck: TruckListing
  variant?: 'compact' | 'default'
}

const currency = (value: number) =>
  new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(
    value
  )

export function TruckCard({ truck, variant = 'default' }: Props) {
  return (
    <article className="group rounded-3xl border border-white/5 bg-slate-900/60 p-4 shadow-xl shadow-black/20 backdrop-blur">
      <div className="relative overflow-hidden rounded-2xl">
        <img
          src={truck.photo_url}
          alt={truck.title}
          className="h-56 w-full rounded-2xl object-cover transition duration-300 group-hover:scale-105"
        />
        <div className="absolute left-4 top-4 rounded-full bg-white/90 px-4 py-1 text-xs font-semibold text-slate-900">
          {truck.condition}
        </div>
      </div>

      <div className="space-y-3 pt-4">
        <div>
          <p className="text-sm uppercase tracking-[0.2em] text-orange-300">{truck.year}</p>
          <h3 className="text-xl font-semibold text-white">{truck.title}</h3>
          <p className="text-sm text-slate-300">
            {truck.make} • {truck.model}
          </p>
        </div>

        <div className="flex flex-wrap gap-3 text-sm text-slate-200">
          <span className="inline-flex items-center gap-2 text-white">
            <DollarSign size={16} className="text-orange-400" />
            {currency(truck.price)}
          </span>
          <span className="inline-flex items-center gap-2">
            <Gauge size={16} className="text-orange-400" />
            {new Intl.NumberFormat().format(truck.mileage)} mi
          </span>
        </div>

        {truck.powertrain ? (
          <p className="text-sm text-slate-300">
            {truck.powertrain} • {truck.drivetrain}
          </p>
        ) : null}

        <div className="flex flex-wrap gap-2">
          {truck.tags?.slice(0, variant === 'compact' ? 2 : 4).map((tag) => (
            <span
              key={tag}
              className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-semibold text-slate-100"
            >
              {tag}
            </span>
          ))}
        </div>

        <div className="flex items-center gap-2 text-sm text-slate-300">
          <MapPin size={16} className="text-orange-400" />
          {truck.location_city}, {truck.location_state}
        </div>
      </div>
    </article>
  )
}
