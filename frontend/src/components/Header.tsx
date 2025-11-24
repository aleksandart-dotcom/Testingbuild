import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { Menu, X } from 'lucide-react'

const navItems = [
  { label: 'Drivers', href: '/#drivers' },
  { label: 'Culture', href: '/#culture' },
  { label: 'Trucks', href: '/trucks' }
]

const isHashLink = (href: string) => href.startsWith('#') || href.includes('#')

export function Header() {
  const [open, setOpen] = useState(false)

  const closeMenu = () => setOpen(false)

  const renderLink = (item: (typeof navItems)[number]) => {
    if (isHashLink(item.href)) {
      const [path, hash] = item.href.split('#')
      return (
        <a
          key={item.label}
          href={hash ? `${path || ''}#${hash}` : item.href}
          className="text-sm font-medium text-slate-100 transition hover:text-white/80"
          onClick={closeMenu}
        >
          {item.label}
        </a>
      )
    }

    return (
      <NavLink
        key={item.label}
        to={item.href}
        className={({ isActive }) =>
          [
            'text-sm font-medium transition',
            isActive ? 'text-white' : 'text-slate-100 hover:text-white/80'
          ].join(' ')
        }
        onClick={closeMenu}
      >
        {item.label}
      </NavLink>
    )
  }

  return (
    <header className="sticky top-0 z-40 w-full bg-slate-900/70 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Link to="/" className="flex items-center gap-2">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-orange-400 to-rose-500 text-lg font-semibold text-white shadow-lg shadow-orange-500/30">
            TT
          </div>
          <div>
            <p className="text-sm uppercase tracking-[0.25em] text-orange-300">Tag Trans</p>
            <p className="text-base font-semibold text-white">Owner Operator Network</p>
          </div>
        </Link>

        <nav className="hidden items-center gap-8 md:flex">{navItems.map(renderLink)}</nav>

        <div className="hidden items-center gap-3 md:flex">
          <a
            href="/#apply"
            className="rounded-full border border-white/30 px-4 py-2 text-sm font-semibold text-white transition hover:border-white hover:bg-white/10"
          >
            Apply Now
          </a>
          <Link
            to="/trucks"
            className="rounded-full bg-gradient-to-r from-orange-400 to-pink-500 px-4 py-2 text-sm font-semibold text-white shadow-lg shadow-orange-500/30 transition hover:shadow-orange-500/50"
          >
            View Inventory
          </Link>
        </div>

        <button
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/30 text-white md:hidden"
          onClick={() => setOpen((prev) => !prev)}
          aria-label="Toggle navigation"
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {open ? (
        <div className="border-t border-white/10 bg-slate-900/95 px-6 py-4 md:hidden">
          <div className="flex flex-col gap-4 text-white">{navItems.map(renderLink)}</div>
          <div className="mt-6 flex flex-col gap-3">
            <a
              href="/#apply"
              className="rounded-full border border-white/30 px-4 py-2 text-center text-sm font-semibold text-white transition hover:border-white hover:bg-white/10"
              onClick={closeMenu}
            >
              Apply Now
            </a>
            <Link
              to="/trucks"
              className="rounded-full bg-gradient-to-r from-orange-400 to-pink-500 px-4 py-2 text-center text-sm font-semibold text-white shadow-lg shadow-orange-500/30 transition hover:shadow-orange-500/50"
              onClick={closeMenu}
            >
              View Inventory
            </Link>
          </div>
        </div>
      ) : null}
    </header>
  )
}
