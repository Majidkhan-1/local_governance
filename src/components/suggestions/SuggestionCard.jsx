import { ArrowRight, CalendarDays, MapPin } from 'lucide-react'
import { Link } from 'react-router-dom'
import StatusBadge from '../common/StatusBadge.jsx'
import { formatDate } from '../../utils/helpers.js'

function SuggestionCard({ suggestion }) {
  return (
    <article className="flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md sm:p-6">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-800">
          {suggestion.category}
        </span>
        <StatusBadge status={suggestion.status} />
      </div>
      <h3 className="mt-5 text-lg font-semibold leading-7 text-slate-950">
        <Link
          to={`/suggestions/${suggestion.id}`}
          className="rounded-sm hover:text-emerald-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700"
        >
          {suggestion.title}
        </Link>
      </h3>
      <p className="mt-2 line-clamp-3 flex-1 text-sm leading-6 text-slate-600">
        {suggestion.description}
      </p>
      <div className="mt-5 flex flex-wrap gap-x-4 gap-y-2 border-t border-slate-100 pt-4 text-xs text-slate-500">
        <span className="inline-flex items-center gap-1.5">
          <MapPin aria-hidden="true" size={14} />
          {suggestion.area}
        </span>
        <span className="inline-flex items-center gap-1.5">
          <CalendarDays aria-hidden="true" size={14} />
          {formatDate(suggestion.createdAt)}
        </span>
      </div>
      <Link
        to={`/suggestions/${suggestion.id}`}
        className="mt-4 inline-flex w-fit items-center gap-2 text-sm font-semibold text-emerald-800 hover:text-emerald-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700"
      >
        View details
        <ArrowRight aria-hidden="true" size={16} />
      </Link>
    </article>
  )
}

export default SuggestionCard
