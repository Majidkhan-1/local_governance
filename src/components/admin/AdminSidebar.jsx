import {
  ArrowUpRight,
  ClipboardList,
  Home,
  LayoutDashboard,
} from 'lucide-react'
import { Link, NavLink } from 'react-router-dom'

function AdminSidebar() {
  return (
    <aside className="min-w-0 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm lg:sticky lg:top-24 lg:p-5">
      <div className="flex items-start gap-3">
        <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-emerald-100 text-emerald-800">
          <LayoutDashboard aria-hidden="true" size={20} />
        </span>
        <div>
          <p className="text-sm font-bold text-slate-950">Demo control room</p>
          <p className="mt-1 text-xs leading-5 text-slate-500">
            Admin dashboard
          </p>
        </div>
      </div>

      <div className="mt-4 rounded-lg border border-amber-200 bg-amber-50 px-3 py-2.5 text-xs leading-5 text-amber-900">
        Demo only — this panel is not protected by authentication.
      </div>

      <nav
        aria-label="Admin navigation"
        className="mt-4 flex w-full min-w-0 gap-2 overflow-x-auto lg:flex-col lg:overflow-visible"
      >
        <NavLink
          to="/admin"
          end
          className={({ isActive }) =>
            `inline-flex shrink-0 items-center gap-2 rounded-lg px-3 py-2.5 text-sm font-medium transition ${
              isActive
                ? 'bg-emerald-50 text-emerald-900'
                : 'text-slate-600 hover:bg-slate-100 hover:text-slate-950'
            }`
          }
        >
          <LayoutDashboard aria-hidden="true" size={17} />
          Overview
        </NavLink>
        <a
          href="#suggestions"
          className="inline-flex shrink-0 items-center gap-2 rounded-lg px-3 py-2.5 text-sm font-medium text-slate-600 transition hover:bg-slate-100 hover:text-slate-950"
        >
          <ClipboardList aria-hidden="true" size={17} />
          Suggestions
        </a>
        <Link
          to="/suggestions"
          className="inline-flex shrink-0 items-center gap-2 rounded-lg px-3 py-2.5 text-sm font-medium text-slate-600 transition hover:bg-slate-100 hover:text-slate-950"
        >
          <ArrowUpRight aria-hidden="true" size={17} />
          Citizen board
        </Link>
        <Link
          to="/"
          className="inline-flex shrink-0 items-center gap-2 rounded-lg px-3 py-2.5 text-sm font-medium text-slate-600 transition hover:bg-slate-100 hover:text-slate-950"
        >
          <Home aria-hidden="true" size={17} />
          Return to site
        </Link>
      </nav>
    </aside>
  )
}

export default AdminSidebar
