import { useState } from 'react'
import { CalendarDays, MapPin, Trash2, UserRound } from 'lucide-react'
import ConfirmDialog from '../common/ConfirmDialog.jsx'
import EmptyState from '../common/EmptyState.jsx'
import StatusBadge from '../common/StatusBadge.jsx'
import { SUGGESTION_STATUSES } from '../../utils/constants.js'
import { formatDate } from '../../utils/helpers.js'

function StatusControl({ suggestion, onStatusChange }) {
  return (
    <label className="block">
      <span className="sr-only">
        Change status for {suggestion.title}
      </span>
      <select
        value={suggestion.status}
        onChange={(event) =>
          onStatusChange(suggestion.id, event.target.value)
        }
        className="w-full min-w-36 rounded-lg border border-slate-300 bg-white px-2.5 py-2 text-sm text-slate-800 outline-none transition focus:border-emerald-600 focus:ring-2 focus:ring-emerald-600/20"
      >
        {SUGGESTION_STATUSES.map((status) => (
          <option key={status} value={status}>
            {status}
          </option>
        ))}
      </select>
    </label>
  )
}

function AdminSuggestionTable({
  suggestions,
  onStatusChange,
  onDelete,
}) {
  const [pendingDelete, setPendingDelete] = useState(null)
  const [actionError, setActionError] = useState('')

  function handleStatusChange(id, status) {
    setActionError('')
    try {
      onStatusChange(id, status)
    } catch (error) {
      setActionError(
        error instanceof Error ? error.message : 'The status could not be updated.',
      )
    }
  }

  function handleConfirmDelete() {
    if (!pendingDelete) return

    setActionError('')
    try {
      onDelete(pendingDelete.id)
      setPendingDelete(null)
    } catch (error) {
      setActionError(
        error instanceof Error ? error.message : 'The suggestion could not be deleted.',
      )
    }
  }

  return (
    <>
      {actionError && (
        <p
          role="alert"
          className="mb-4 rounded-lg border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-800"
        >
          {actionError}
        </p>
      )}

      {suggestions.length === 0 ? (
        <EmptyState
          title="No suggestions to manage"
          description="Try changing the search or filters to see more results."
        />
      ) : (
        <>
          <div className="space-y-3 md:hidden">
            {suggestions.map((suggestion) => (
              <article
                key={suggestion.id}
                className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm"
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-medium text-emerald-800">
                      {suggestion.category}
                    </p>
                    <h3 className="mt-1 break-words text-sm font-semibold leading-6 text-slate-950">
                      {suggestion.title}
                    </h3>
                  </div>
                  <StatusBadge status={suggestion.status} />
                </div>
                <div className="mt-3 flex flex-wrap gap-x-4 gap-y-2 text-xs text-slate-500">
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin aria-hidden="true" size={14} />
                    {suggestion.area}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <CalendarDays aria-hidden="true" size={14} />
                    {formatDate(suggestion.createdAt)}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <UserRound aria-hidden="true" size={14} />
                    {suggestion.citizenName || 'Community member'}
                  </span>
                </div>
                <div className="mt-4 flex flex-col gap-3 border-t border-slate-100 pt-4 sm:flex-row sm:items-center sm:justify-between">
                  <StatusControl
                    suggestion={suggestion}
                    onStatusChange={handleStatusChange}
                  />
                  <button
                    type="button"
                    onClick={() => setPendingDelete(suggestion)}
                    aria-label={`Delete ${suggestion.title}`}
                    className="inline-flex items-center justify-center gap-2 rounded-lg border border-rose-200 px-3 py-2 text-sm font-semibold text-rose-800 transition hover:bg-rose-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-700"
                  >
                    <Trash2 aria-hidden="true" size={16} />
                    Delete
                  </button>
                </div>
              </article>
            ))}
          </div>

          <div className="hidden overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm md:block">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[850px] divide-y divide-slate-200 text-left">
                <thead className="bg-slate-50">
                  <tr>
                    <th
                      scope="col"
                      className="px-5 py-3 text-xs font-semibold uppercase tracking-wide text-slate-600"
                    >
                      Suggestion
                    </th>
                    <th
                      scope="col"
                      className="px-5 py-3 text-xs font-semibold uppercase tracking-wide text-slate-600"
                    >
                      Area
                    </th>
                    <th
                      scope="col"
                      className="px-5 py-3 text-xs font-semibold uppercase tracking-wide text-slate-600"
                    >
                      Submitted
                    </th>
                    <th
                      scope="col"
                      className="px-5 py-3 text-xs font-semibold uppercase tracking-wide text-slate-600"
                    >
                      Status
                    </th>
                    <th
                      scope="col"
                      className="px-5 py-3 text-xs font-semibold uppercase tracking-wide text-slate-600"
                    >
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {suggestions.map((suggestion) => (
                    <tr key={suggestion.id} className="align-top">
                      <td className="max-w-sm px-5 py-4">
                        <p className="text-sm font-semibold text-slate-900">
                          {suggestion.title}
                        </p>
                        <p className="mt-1 text-xs text-slate-500">
                          {suggestion.category}
                        </p>
                        <p className="mt-2 line-clamp-2 text-xs leading-5 text-slate-600">
                          {suggestion.description}
                        </p>
                      </td>
                      <td className="px-5 py-4 text-sm text-slate-700">
                        {suggestion.area}
                      </td>
                      <td className="px-5 py-4 text-sm text-slate-600">
                        {formatDate(suggestion.createdAt)}
                      </td>
                      <td className="px-5 py-4">
                        <div className="space-y-2">
                          <StatusBadge status={suggestion.status} />
                          <StatusControl
                            suggestion={suggestion}
                            onStatusChange={handleStatusChange}
                          />
                        </div>
                      </td>
                      <td className="px-5 py-4 text-right">
                        <button
                          type="button"
                          onClick={() => setPendingDelete(suggestion)}
                          aria-label={`Delete ${suggestion.title}`}
                          className="inline-flex items-center justify-center rounded-lg p-2 text-rose-700 transition hover:bg-rose-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-700"
                        >
                          <Trash2 aria-hidden="true" size={17} />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </>
      )}

      <ConfirmDialog
        isOpen={pendingDelete !== null}
        title="Delete this suggestion?"
        message={
          pendingDelete
            ? `“${pendingDelete.title}” will be permanently removed from this browser. This action cannot be undone.`
            : ''
        }
        confirmLabel="Delete suggestion"
        onCancel={() => setPendingDelete(null)}
        onConfirm={handleConfirmDelete}
      />
    </>
  )
}

export default AdminSuggestionTable
