import { isSuggestionRecord } from '../utils/suggestionModel.js'

export const SUGGESTIONS_STORAGE_KEY = 'local-governance-suggestions'

function getErrorMessage(error) {
  return error instanceof Error ? error.message : String(error)
}

export function readSuggestionsFromStorage() {
  let serializedSuggestions

  try {
    if (typeof window === 'undefined') {
      throw new Error('Local Storage is only available in a browser.')
    }

    serializedSuggestions = window.localStorage.getItem(SUGGESTIONS_STORAGE_KEY)
  } catch (error) {
    throw new Error(`Unable to read suggestions from Local Storage: ${getErrorMessage(error)}`)
  }

  if (serializedSuggestions === null) {
    return { status: 'missing', suggestions: [] }
  }

  let parsedSuggestions
  try {
    parsedSuggestions = JSON.parse(serializedSuggestions)
  } catch (error) {
    if (!(error instanceof SyntaxError)) {
      throw error
    }

    return {
      status: 'invalid',
      suggestions: [],
      error: new Error('Saved suggestions contain invalid JSON and were not changed.'),
    }
  }

  if (
    !Array.isArray(parsedSuggestions) ||
    !parsedSuggestions.every(isSuggestionRecord)
  ) {
    return {
      status: 'invalid',
      suggestions: [],
      error: new Error('Saved suggestions have an invalid data structure and were not changed.'),
    }
  }

  return { status: 'valid', suggestions: parsedSuggestions }
}

export function writeSuggestionsToStorage(suggestions) {
  if (!Array.isArray(suggestions) || !suggestions.every(isSuggestionRecord)) {
    throw new TypeError('Only valid suggestion records can be saved.')
  }

  let serializedSuggestions
  try {
    serializedSuggestions = JSON.stringify(suggestions)
  } catch (error) {
    throw new Error(`Unable to serialize suggestions: ${getErrorMessage(error)}`)
  }

  try {
    if (typeof window === 'undefined') {
      throw new Error('Local Storage is only available in a browser.')
    }

    window.localStorage.setItem(SUGGESTIONS_STORAGE_KEY, serializedSuggestions)
  } catch (error) {
    throw new Error(`Unable to save suggestions to Local Storage: ${getErrorMessage(error)}`)
  }
}
