import EmptyState from '../common/EmptyState.jsx'
import SuggestionCard from './SuggestionCard.jsx'

function SuggestionList({
  suggestions,
  emptyTitle,
  emptyDescription,
}) {
  if (suggestions.length === 0) {
    return (
      <EmptyState title={emptyTitle} description={emptyDescription} />
    )
  }

  return (
    <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
      {suggestions.map((suggestion) => (
        <SuggestionCard key={suggestion.id} suggestion={suggestion} />
      ))}
    </div>
  )
}

export default SuggestionList
