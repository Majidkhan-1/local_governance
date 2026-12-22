import { useMemo, useState } from 'react'
import {
  CheckCircle2,
  ClipboardList,
  Clock3,
  Eye,
  RefreshCw,
} from 'lucide-react'
import AdminSidebar from '../components/admin/AdminSidebar.jsx'
import AdminStatsCard from '../components/admin/AdminStatsCard.jsx'
import AdminSuggestionTable from '../components/admin/AdminSuggestionTable.jsx'
import SuggestionFilters from '../components/suggestions/SuggestionFilters.jsx'
import useSuggestions from '../hooks/useSuggestions.js'

function AdminDashboardPage() {
  const { suggestions, updateSuggestion, deleteSuggestion } = useSuggestions()
  const [searchTerm, setSearchTerm] = useState('')
  const [category, setCategory] = useState('')
  const [status, setStatus] = useState('')

  const stats = [
    {
      label: 'Total suggestions',
      value: suggestions.length,
      description: 'All suggestions in this browser',
      Icon: ClipboardList,
      tone: 'slate',
    },
    {
      label: 'Pending',
      value: suggestions.filter((item) => item.status === 'Submitted').length,
      description: 'Submitted and awaiting review',
      Icon: Clock3,
      tone: 'amber',
    },
    {
      label: 'Under review',
      value: suggestions.filter((item) => item.status === 'Under Review').length,
      description: 'Being assessed by the team',
      Icon: Eye,
      tone: 'blue',
    },
    {
      label: 'In progress',
      value: suggestions.filter((item) => item.status === 'In Progress').length,
      description: 'Work is underway',
      Icon: RefreshCw,
      tone: 'violet',
    },
    {
      label: 'Resolved',
      value: suggestions.filter((item) => item.status === 'Resolved').length,
      description: 'Marked as resolved',
      Icon: CheckCircle2,
      tone: 'emerald',
    },
  ]

  const filteredSuggestions = useMemo(() => {
    const normalizedQuery = searchTerm.trim().toLocaleLowerCase()

    return [...suggestions]
      .sort((left, right) => new Date(right.createdAt) - new Date(left.createdAt))
      .filter((suggestion) => {
        const matchesSearch =
          normalizedQuery.length === 0 ||
          suggestion.title.toLocaleLowerCase().includes(normalizedQuery) ||
          suggestion.description.toLocaleLowerCase().includes(normalizedQuery)

        return (
          matchesSearch &&
          (category === '' || suggestion.category === category) &&
          (status === '' || suggestion.status === status)
        )
      })
  }, [suggestions, searchTerm, category, status])

  function clearFilters() {
    setSearchTerm('')
    setCategory('')
    setStatus('')
  }

  function handleStatusChange(id, nextStatus) {
    updateSuggestion(id, { status: nextStatus })
  }

  function handleDelete(id) {
    deleteSuggestion(id)
  }

  return (
    <div className="mx-auto max-w-[90rem] px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
      <div className="grid gap-6 lg:grid-cols-[250px_minmax(0,1fr)]">
        <AdminSidebar />

        <div className="min-w-0">
          <header className="flex flex-col gap-3 border-b border-slate-200 pb-6 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.15em] text-emerald-700">
                Demo admin panel
              </p>
              <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
                Suggestions dashboard
              </h1>
              <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-600">
                Review community feedback and keep each suggestion’s status up
                to date.
              </p>
            </div>
            <p className="inline-flex w-fit items-center rounded-full border border-amber-200 bg-amber-50 px-3 py-1.5 text-xs font-semibold text-amber-900">
              Demo only · not protected
            </p>
          </header>

          <section aria-label="Suggestion statistics" className="mt-6">
            <div className="grid grid-cols-2 gap-3 sm:gap-4 xl:grid-cols-5">
              {stats.map((stat) => (
                <AdminStatsCard key={stat.label} {...stat} />
              ))}
            </div>
          </section>

          <section id="suggestions" className="mt-9 scroll-mt-24">
            <div className="mb-4">
              <h2 className="text-xl font-bold text-slate-950">
                Manage suggestions
              </h2>
              <p className="mt-1 text-sm text-slate-600">
                Update status or remove an entry. Changes are saved to this
                browser immediately.
              </p>
            </div>

            <SuggestionFilters
              searchTerm={searchTerm}
              category={category}
              status={status}
              onSearchChange={setSearchTerm}
              onCategoryChange={setCategory}
              onStatusChange={setStatus}
              onClear={clearFilters}
            />

            <div className="mb-3 mt-5 flex items-center justify-between gap-4">
              <p className="text-sm text-slate-600" aria-live="polite">
                Showing{' '}
                <span className="font-semibold text-slate-900">
                  {filteredSuggestions.length}
                </span>{' '}
                of {suggestions.length} suggestions
              </p>
            </div>

            <AdminSuggestionTable
              suggestions={filteredSuggestions}
              onStatusChange={handleStatusChange}
              onDelete={handleDelete}
            />
          </section>
        </div>
      </div>
    </div>
  )
}

export default AdminDashboardPage
