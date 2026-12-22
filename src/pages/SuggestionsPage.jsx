import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import SuggestionFilters from '../components/suggestions/SuggestionFilters.jsx'
import SuggestionList from '../components/suggestions/SuggestionList.jsx'
import useSuggestions from '../hooks/useSuggestions.js'

function SuggestionsPage() {
  const { suggestions } = useSuggestions()
  const [searchTerm, setSearchTerm] = useState('')
  const [category, setCategory] = useState('')
  const [status, setStatus] = useState('')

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

  return (
    <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.15em] text-emerald-700">
            Community board
          </p>
          <h1 className="mt-3 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
            Local suggestions
          </h1>
          <p className="mt-3 max-w-2xl text-base leading-7 text-slate-600">
            Explore issues and ideas shared by residents, and see their current
            status.
          </p>
        </div>
        <Link
          to="/submit"
          className="inline-flex w-fit items-center justify-center rounded-lg bg-emerald-700 px-5 py-3 text-sm font-semibold text-white transition hover:bg-emerald-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700"
        >
          Submit a suggestion
        </Link>
      </div>

      <div className="mt-8">
        <SuggestionFilters
          searchTerm={searchTerm}
          category={category}
          status={status}
          onSearchChange={setSearchTerm}
          onCategoryChange={setCategory}
          onStatusChange={setStatus}
          onClear={clearFilters}
        />
      </div>

      <div className="mb-4 mt-7 flex items-center justify-between gap-4">
        <p className="text-sm text-slate-600" aria-live="polite">
          <span className="font-semibold text-slate-900">
            {filteredSuggestions.length}
          </span>{' '}
          {filteredSuggestions.length === 1 ? 'suggestion' : 'suggestions'} found
        </p>
      </div>

      <SuggestionList
        suggestions={filteredSuggestions}
        emptyTitle={
          suggestions.length === 0
            ? 'No suggestions have been shared yet'
            : 'No suggestions match these filters'
        }
        emptyDescription={
          suggestions.length === 0
            ? 'Share the first issue or idea for your area.'
            : 'Try a different search term or clear one or more filters.'
        }
      />
    </section>
  )
}

export default SuggestionsPage
