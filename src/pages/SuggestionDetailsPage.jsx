import {
  ArrowLeft,
  CalendarDays,
  MapPin,
  UserRound,
} from 'lucide-react'
import { Link, useParams } from 'react-router-dom'
import EmptyState from '../components/common/EmptyState.jsx'
import StatusBadge from '../components/common/StatusBadge.jsx'
import useSuggestions from '../hooks/useSuggestions.js'
import { formatDate } from '../utils/helpers.js'

function SuggestionDetailsPage() {
  const { id } = useParams()
  const { suggestions } = useSuggestions()
  const suggestion = suggestions.find((item) => item.id === id)

  if (!suggestion) {
    return (
      <section className="mx-auto max-w-4xl px-4 py-12 sm:px-6 sm:py-16">
        <Link
          to="/suggestions"
          className="mb-8 inline-flex items-center gap-2 text-sm font-semibold text-slate-600 hover:text-emerald-800"
        >
          <ArrowLeft aria-hidden="true" size={16} />
          All suggestions
        </Link>
        <EmptyState
          title="Suggestion not found"
          description="It may have been removed, or the link may be incorrect."
        />
      </section>
    )
  }

  return (
    <article className="mx-auto max-w-4xl px-4 py-12 sm:px-6 sm:py-16">
      <Link
        to="/suggestions"
        className="inline-flex items-center gap-2 text-sm font-semibold text-slate-600 hover:text-emerald-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700"
      >
        <ArrowLeft aria-hidden="true" size={16} />
        All suggestions
      </Link>

      <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-800">
            {suggestion.category}
          </span>
          <StatusBadge status={suggestion.status} />
        </div>

        <h1 className="mt-5 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
          {suggestion.title}
        </h1>

        <div className="mt-5 flex flex-wrap gap-x-5 gap-y-3 border-b border-slate-100 pb-6 text-sm text-slate-600">
          <span className="inline-flex items-center gap-2">
            <MapPin aria-hidden="true" size={17} className="text-emerald-800" />
            {suggestion.area}
          </span>
          <span className="inline-flex items-center gap-2">
            <CalendarDays
              aria-hidden="true"
              size={17}
              className="text-emerald-800"
            />
            Submitted {formatDate(suggestion.createdAt)}
          </span>
        </div>

        <section className="py-6">
          <h2 className="text-base font-semibold text-slate-950">
            About this suggestion
          </h2>
          <p className="mt-3 whitespace-pre-wrap text-sm leading-7 text-slate-700 sm:text-base">
            {suggestion.description}
          </p>
        </section>

        <div className="flex items-center gap-2 border-t border-slate-100 pt-5 text-sm text-slate-600">
          <UserRound aria-hidden="true" size={17} className="text-slate-400" />
          Shared by{' '}
          <span className="font-medium text-slate-800">
            {suggestion.citizenName || 'A community member'}
          </span>
        </div>

        <p className="mt-3 text-xs text-slate-500">
          Last updated {formatDate(suggestion.updatedAt)}
        </p>
      </div>
    </article>
  )
}

export default SuggestionDetailsPage
