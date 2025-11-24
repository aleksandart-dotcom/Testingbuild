import { useEffect, useState } from 'react'
import { ArrowRight, ShieldCheck, Clock3, LineChart, Sparkles, Star } from 'lucide-react'
import { ApplicationForm } from '../components/ApplicationForm'
import { TruckCard } from '../components/TruckCard'
import { TrucksAPI } from '../lib/api'
import type { TruckListing } from '../types'

const statTiles = [
  { label: 'Owner-Operators', value: '450+', detail: 'active across the lower 48' },
  { label: 'Avg. Weekly Settlements', value: '$6,800', detail: 'after fuel & fees' },
  { label: 'On-Time Performance', value: '98.2%', detail: 'powered by concierge dispatch' }
]

const driverPillars = [
  {
    title: 'Concierge dispatch',
    body: 'Dedicated planners who chase headhauls and reloads so you can stay focused on the lane ahead.',
    icon: ShieldCheck
  },
  {
    title: 'Transparent settlements',
    body: 'Real-time load boards, fuel cards, and maintenance escrows delivered inside one modern portal.',
    icon: LineChart
  },
  {
    title: 'Purpose-built freight',
    body: 'Drop-and-hook national accounts plus premium project freight for drivers who want to scale.',
    icon: Sparkles
  }
]

const cultureMoments = [
  { title: 'Dallas Driver Hub', detail: 'Live maintenance techs, showers, and wellness rooms.' },
  { title: 'TagTrans Connect', detail: 'Bi-weekly town halls hosted by ops + driver advisory board.' },
  { title: 'Giveback Miles', detail: 'We sponsor 1¢ per dispatched mile to childhood cancer research.' }
]

export function LandingPage() {
  const [featured, setFeatured] = useState<TruckListing[]>([])
  const [isLoading, setLoading] = useState(true)

  useEffect(() => {
    let mounted = true
    TrucksAPI.featured()
      .then((trucks) => {
        if (mounted) setFeatured(trucks)
      })
      .catch(() => {
        if (mounted) setFeatured([])
      })
      .finally(() => {
        if (mounted) setLoading(false)
      })
    return () => {
      mounted = false
    }
  }, [])

  return (
    <div className="bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950">
      <section className="overflow-hidden">
        <div className="mx-auto flex max-w-6xl flex-col gap-10 px-6 pb-20 pt-24 lg:flex-row lg:items-center">
          <div className="flex-1 space-y-6">
            <p className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-semibold uppercase tracking-[0.3em] text-orange-300">
              <Clock3 size={16} /> Ready-to-roll freight
            </p>
            <h1 className="text-4xl font-semibold leading-tight text-white md:text-6xl">
              Modern capacity for owner-operators who want to grow with TAG Trans.
            </h1>
            <p className="text-lg text-slate-200 md:text-xl">
              Lease on with transparent dispatch, curated equipment, and elite support built around your
              business—not ours.
            </p>
            <div className="flex flex-col gap-4 sm:flex-row">
              <a
                href="#apply"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-orange-400 to-pink-500 px-6 py-3 text-base font-semibold text-white shadow-2xl shadow-orange-500/40 transition hover:translate-y-0.5 hover:shadow-orange-500/60"
              >
                Start Application <ArrowRight size={18} />
              </a>
              <a
                href="/trucks"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/20 px-6 py-3 text-base font-semibold text-white transition hover:border-white hover:bg-white/10"
              >
                Browse Trucks
              </a>
            </div>
            <div className="grid gap-4 sm:grid-cols-3">
              {statTiles.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-2xl border border-white/5 bg-white/5 px-4 py-3 text-center shadow-inner shadow-white/5"
                >
                  <p className="text-2xl font-semibold text-white">{stat.value}</p>
                  <p className="text-xs uppercase tracking-[0.4em] text-orange-300">{stat.label}</p>
                  <p className="mt-1 text-xs text-slate-300">{stat.detail}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="flex-1">
            <div className="relative rounded-[36px] border border-white/10 bg-gradient-to-br from-slate-900 to-slate-800 p-6 shadow-[0_20px_60px_rgba(8,15,40,0.8)]">
              <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top,_rgba(248,113,113,0.35),_transparent_60%)]" />
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <p className="text-sm uppercase tracking-[0.3em] text-orange-300">Fleet Snapshot</p>
                  <span className="text-xs text-slate-300">Updated daily</span>
                </div>
                <div className="rounded-3xl border border-white/5 bg-slate-900/80 p-4">
                  <p className="text-sm text-slate-300">Average driver EBITDA</p>
                  <p className="text-4xl font-semibold text-white">$185k</p>
                  <p className="text-xs text-slate-400">2024 audited driver network</p>
                </div>
                <div className="grid gap-3 md:grid-cols-2">
                  <div className="rounded-2xl border border-white/5 bg-white/5 p-3">
                    <p className="text-xs uppercase tracking-[0.4em] text-orange-300">Project freight</p>
                    <p className="text-lg font-semibold text-white">52 lanes</p>
                    <p className="text-xs text-slate-400">Energy + aerospace</p>
                  </div>
                  <div className="rounded-2xl border border-white/5 bg-white/5 p-3">
                    <p className="text-xs uppercase tracking-[0.4em] text-orange-300">Drop trailers</p>
                    <p className="text-lg font-semibold text-white">780+</p>
                    <p className="text-xs text-slate-400">Nationwide pool</p>
                  </div>
                </div>
                <div className="rounded-2xl border border-green-400/30 bg-green-400/10 px-4 py-3 text-sm text-green-200">
                  <p className="font-semibold uppercase tracking-[0.4em]">Driver spotlight</p>
                  <p className="mt-1 text-white">
                    “TAG Trans gave me premium freight plus the freedom to grow a small fleet.”
                  </p>
                  <p className="text-xs text-green-100/70">— Alicia M., 3-truck step deck operator</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="drivers" className="mx-auto max-w-6xl px-6 py-16">
        <div className="mb-10 text-center">
          <p className="text-xs uppercase tracking-[0.4em] text-orange-300">Owner-Operator Program</p>
          <h2 className="mt-2 text-3xl font-semibold text-white">Built for entrepreneurs of the highway</h2>
          <p className="mt-3 text-base text-slate-300">
            From cashflow clarity to concierge breakdown support, we keep you scalable and protected.
          </p>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {driverPillars.map((pillar) => (
            <div key={pillar.title} className="rounded-[28px] border border-white/5 bg-white/5 p-6">
              <pillar.icon className="mb-4 h-10 w-10 text-orange-300" />
              <h3 className="text-xl font-semibold text-white">{pillar.title}</h3>
              <p className="mt-2 text-sm text-slate-300">{pillar.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-16">
        <div className="flex flex-col gap-8 lg:flex-row">
          <div className="flex-1">
            <p className="text-xs uppercase tracking-[0.4em] text-orange-300">Culture & Community</p>
            <h2 className="mt-2 text-3xl font-semibold text-white">People-first culture that scales with you</h2>
            <p className="mt-4 text-slate-300">
              Most carriers talk about partnerships. We prove it with transparent data and real human support. The
              more you grow, the more resources we unlock.
            </p>
            <div className="mt-6 space-y-4">
              {cultureMoments.map((moment) => (
                <div key={moment.title} className="rounded-2xl border border-white/5 bg-white/5 p-4">
                  <p className="text-sm uppercase tracking-[0.4em] text-orange-300">{moment.title}</p>
                  <p className="mt-2 text-sm text-slate-200">{moment.detail}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="flex-1 rounded-[32px] border border-white/10 bg-gradient-to-br from-slate-900 to-slate-800 p-6">
            <p className="text-sm uppercase tracking-[0.4em] text-orange-300">Driver Praise</p>
            <div className="mt-6 space-y-8">
              {[
                {
                  name: 'Marco S.',
                  fleet: 'Flatbed Operator',
                  quote:
                    'The transparency of settlements and fuel data instantly boosted my margins. Their planners chase the freight I actually want.',
                  score: '4.9 / 5'
                },
                {
                  name: 'Danielle T.',
                  fleet: 'Step Deck Owner',
                  quote:
                    'I scaled from one truck to three with TAG. Every truck gets the same concierge treatment, and the maintenance bench keeps us rolling.',
                  score: '5.0 / 5'
                }
              ].map((story) => (
                <div key={story.name} className="rounded-2xl border border-white/5 bg-white/5 p-4">
                  <div className="flex items-center justify-between text-sm text-orange-300">
                    <span className="inline-flex items-center gap-2">
                      <Star size={16} /> {story.score}
                    </span>
                    <span>{story.fleet}</span>
                  </div>
                  <p className="mt-3 text-lg font-semibold text-white">{story.quote}</p>
                  <p className="mt-2 text-sm text-slate-300">— {story.name}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-16">
        <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.4em] text-orange-300">Marketplace</p>
            <h2 className="mt-2 text-3xl font-semibold text-white">Curated iron ready to lease on</h2>
            <p className="mt-3 text-slate-300">
              We recondition late-model tractors and spec heavy-haul gear so you can step directly into premium freight.
            </p>
          </div>
          <a
            href="/trucks"
            className="inline-flex items-center gap-2 rounded-full border border-white/20 px-5 py-2 text-sm font-semibold text-white transition hover:border-white hover:bg-white/10"
          >
            View full inventory <ArrowRight size={16} />
          </a>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {isLoading ? (
            <div className="md:col-span-3 text-center text-slate-300">Loading trucks...</div>
          ) : featured.length ? (
            featured.map((truck) => <TruckCard key={truck.id} truck={truck} variant="compact" />)
          ) : (
            <div className="md:col-span-3 rounded-3xl border border-white/10 bg-white/5 p-8 text-center text-slate-300">
              Inventory is updating. Check back soon!
            </div>
          )}
        </div>
      </section>

      <section id="apply" className="mx-auto max-w-6xl px-6 pb-20">
        <div className="grid gap-8 lg:grid-cols-2">
          <div className="space-y-6">
            <p className="text-xs uppercase tracking-[0.4em] text-orange-300">Next Steps</p>
            <h2 className="text-3xl font-semibold text-white">3 steps to roll with TAG</h2>
            <ol className="space-y-4 text-slate-300">
              {[
                'Share your business goals so we can align freight + settlements.',
                'Pair you with a success manager and spec the right truck + trailer.',
                'Complete onboarding remotely and roll within 7 business days.'
              ].map((step, index) => (
                <li
                  key={step}
                  className="flex gap-4 rounded-2xl border border-white/5 bg-white/5 p-4 text-sm leading-relaxed"
                >
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-orange-400/20 font-semibold text-orange-300">
                    {index + 1}
                  </span>
                  {step}
                </li>
              ))}
            </ol>

            <div className="rounded-3xl border border-white/10 bg-white/5 p-4 text-sm text-slate-200">
              <p className="font-semibold text-white">Concierge Support</p>
              <p className="mt-1">Call / text recruiting: (972) 707-5002</p>
              <p>Email: drive@tagtrans.net</p>
            </div>
          </div>
          <ApplicationForm />
        </div>
      </section>
    </div>
  )
}
