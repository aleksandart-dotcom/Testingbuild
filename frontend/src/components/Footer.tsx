import { MapPin, PhoneCall, Mail } from 'lucide-react'

export function Footer() {
  return (
    <footer className="border-t border-white/5 bg-slate-950/90">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-6 py-12 md:flex-row md:justify-between">
        <div>
          <p className="text-sm uppercase tracking-[0.25em] text-orange-300">Tag Trans</p>
          <p className="mt-2 text-2xl font-semibold text-white">Driving owner-operators forward.</p>
          <p className="mt-4 max-w-md text-sm text-slate-300">
            Purpose-built freight programs, concierge support, and curated iron to keep you profitable
            and home when it matters.
          </p>
        </div>
        <div className="space-y-4 text-sm text-slate-200">
          <a className="flex items-center gap-3 hover:text-white" href="https://maps.app.goo.gl/KwwdYF3C6hU7GZqA6">
            <MapPin size={16} /> 2601 Wheatland Rd, Dallas, TX
          </a>
          <a className="flex items-center gap-3 hover:text-white" href="tel:+19727075002">
            <PhoneCall size={16} /> (972) 707-5002
          </a>
          <a className="flex items-center gap-3 hover:text-white" href="mailto:drive@tagtrans.net">
            <Mail size={16} /> drive@tagtrans.net
          </a>
        </div>
      </div>
      <div className="border-t border-white/5 py-4 text-center text-xs text-slate-400">
        © {new Date().getFullYear()} TAG Trans. All rights reserved.
      </div>
    </footer>
  )
}
