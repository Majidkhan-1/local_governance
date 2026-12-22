import { useCallback, useMemo, useState } from 'react'
import { SuggestionContext } from './SuggestionContext.js'
import {
  createSuggestion,
  deleteSuggestion,
  getSuggestions,
  updateSuggestion,
} from '../services/suggestionService.js'

function getErrorMessage(error) {
  return error instanceof Error ? error.message : String(error)
}

function createInitialState() {
  try {
    return { suggestions: getSuggestions(), error: null }
  } catch (error) {
    return { suggestions: [], error: getErrorMessage(error) }
  }
}

export function SuggestionProvider({ children }) {
  const [state, setState] = useState(createInitialState)

  const runMutation = useCallback(
    (mutation, updateSuggestions) => {
      try {
        const result = mutation()
        setState((current) => ({
          ...current,
          suggestions: updateSuggestions(current.suggestions, result),
          error: null,
        }))
        return result
      } catch (error) {
        setState((current) => ({ ...current, error: getErrorMessage(error) }))
        throw error
      }
    },
    [],
  )

  const addSuggestion = useCallback(
    (input) =>
      runMutation(
        () => createSuggestion(input),
        (suggestions, created) => [...suggestions, created],
      ),
    [runMutation],
  )

  const editSuggestion = useCallback(
    (id, updates) =>
      runMutation(
        () => updateSuggestion(id, updates),
        (suggestions, updated) =>
          suggestions.map((suggestion) =>
            suggestion.id === updated.id ? updated : suggestion,
          ),
      ),
    [runMutation],
  )

  const removeSuggestion = useCallback(
    (id) =>
      runMutation(
        () => deleteSuggestion(id),
        (suggestions, deleted) =>
          suggestions.filter((suggestion) => suggestion.id !== deleted.id),
      ),
    [runMutation],
  )

  const value = useMemo(
    () => ({
      suggestions: state.suggestions,
      error: state.error,
      addSuggestion,
      updateSuggestion: editSuggestion,
      deleteSuggestion: removeSuggestion,
    }),
    [state, addSuggestion, editSuggestion, removeSuggestion],
  )

  return (
    <SuggestionContext.Provider value={value}>
      {children}
    </SuggestionContext.Provider>
  )
}
