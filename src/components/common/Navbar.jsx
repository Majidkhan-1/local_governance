import { useState } from 'react'
import { Building2, Menu, X } from 'lucide-react'
import { Link, NavLink } from 'react-router-dom'

const navigationLinks = [
  { label: 'Home', to: '/', end: true },
  { label: 'Suggestions', to: '/suggestions' },
  { label: 'Demo admin', to: '/admin' },
]

function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const linkClassName = ({ isActive }) =>
    `block rounded-md px-3 py-2 text-sm font-medium transition ${
      isActive
        ? 'bg-emerald-50 text-emerald-800'
        : 'text-slate-600 hover:bg-slate-100 hover:text-slate-950'
    }`

  return (
    <header className="sticky top-0 z-10 border-b border-slate-200 bg-white/95 backdrop-blur">
      <nav
        aria-label="Main navigation"
        className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8"
      >
        <Link
          to="/"
          className="flex min-w-0 items-center gap-2.5 rounded-md text-slate-950 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-emerald-700"
          onClick={() => setIsMenuOpen(false)}
        >
          <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-emerald-700 text-white">
            <Building2 aria-hidden="true" size={21} />
          </span>
          <span className="truncate text-sm font-bold sm:text-base">
            Local Governance
          </span>
        </Link>

        <button
          type="button"
          aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={isMenuOpen}
          aria-controls="primary-navigation"
          className="inline-flex size-10 items-center justify-center rounded-lg text-slate-700 hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700 md:hidden"
          onClick={() => setIsMenuOpen((open) => !open)}
        >
          {isMenuOpen ? (
            <X aria-hidden="true" size={21} />
          ) : (
            <Menu aria-hidden="true" size={21} />
          )}
        </button>

        <div
          id="primary-navigation"
          className={`absolute left-0 right-0 top-full border-b border-slate-200 bg-white px-4 pb-4 shadow-sm md:static md:flex md:items-center md:gap-2 md:border-0 md:bg-transparent md:p-0 md:shadow-none ${
            isMenuOpen ? 'block' : 'hidden md:flex'
          }`}
        >
          {navigationLinks.map(({ label, to, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              className={linkClassName}
              onClick={() => setIsMenuOpen(false)}
            >
              {label}
            </NavLink>
          ))}
          <Link
            to="/submit"
            className="mt-2 block rounded-lg bg-emerald-700 px-4 py-2.5 text-center text-sm font-semibold text-white transition hover:bg-emerald-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700 md:ml-2 md:mt-0"
            onClick={() => setIsMenuOpen(false)}
          >
            Submit an issue
          </Link>
        </div>
      </nav>
    </header>
  )
}

export default Navbar
