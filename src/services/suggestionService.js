import {
  DEFAULT_SUGGESTION_STATUS,
  SUGGESTION_CATEGORIES,
  SUGGESTION_STATUSES,
} from '../utils/constants.js'
import { isSuggestionRecord } from '../utils/suggestionModel.js'
import {
  readSuggestionsFromStorage,
  writeSuggestionsToStorage,
} from './storageService.js'

const editableFields = new Set([
  'title',
  'category',
  'description',
  'area',
  'citizenName',
  'status',
])

function requireText(value, fieldName) {
  if (typeof value !== 'string' || value.trim().length === 0) {
    throw new TypeError(`${fieldName} must be a non-empty string.`)
  }

  return value.trim()
}

function createDemoSuggestions() {
  const now = new Date().toISOString()

  return [
    {
      id: 'demo-road-repair',
      title: 'Repair potholes on Market Street',
      category: 'Roads and Transportation',
      description:
        'Several deep potholes near the bus stop make this busy stretch difficult and unsafe to cross.',
      area: 'Central Ward',
      citizenName: 'Asha Patel',
      status: 'Under Review',
      createdAt: now,
      updatedAt: now,
    },
    {
      id: 'demo-water-supply',
      title: 'Improve evening water supply',
      category: 'Water Supply',
      description:
        'Water pressure drops considerably in the evenings, affecting several homes in the area.',
      area: 'Lakeview Ward',
      citizenName: '',
      status: 'In Progress',
      createdAt: now,
      updatedAt: now,
    },
    {
      id: 'demo-park-lighting',
      title: 'Add lighting along the public park path',
      category: 'Parks and Environment',
      description:
        'The walking path is very dark after sunset. Adding a few lights would make it safer to use.',
      area: 'North Ward',
      citizenName: 'Ravi Kumar',
      status: 'Submitted',
      createdAt: now,
      updatedAt: now,
    },
  ]
}

function getUniqueId(existingSuggestions) {
  const cryptoApi = globalThis.crypto
  let id

  if (typeof cryptoApi?.randomUUID === 'function') {
    id = cryptoApi.randomUUID()
  } else if (typeof cryptoApi?.getRandomValues === 'function') {
    const bytes = cryptoApi.getRandomValues(new Uint8Array(16))
    id = Array.from(bytes, (byte) => byte.toString(16).padStart(2, '0')).join('')
  } else {
    throw new Error('A secure ID generator is not available in this browser.')
  }

  if (existingSuggestions.some((suggestion) => suggestion.id === id)) {
    return getUniqueId(existingSuggestions)
  }

  return id
}

function normalizeNewSuggestion(input) {
  if (input === null || typeof input !== 'object' || Array.isArray(input)) {
    throw new TypeError('Suggestion details must be provided as an object.')
  }

  const citizenName = input.citizenName === undefined ? '' : input.citizenName
  if (typeof citizenName !== 'string') {
    throw new TypeError('Citizen name must be a string.')
  }

  const suggestion = {
    title: requireText(input.title, 'Title'),
    category: requireText(input.category, 'Category'),
    description: requireText(input.description, 'Description'),
    area: requireText(input.area, 'Area'),
    citizenName: citizenName.trim(),
  }

  if (!SUGGESTION_CATEGORIES.includes(suggestion.category)) {
    throw new TypeError('Choose a valid suggestion category.')
  }

  return suggestion
}

function normalizeUpdates(updates) {
  if (updates === null || typeof updates !== 'object' || Array.isArray(updates)) {
    throw new TypeError('Suggestion updates must be provided as an object.')
  }

  const entries = Object.entries(updates)
  if (entries.length === 0) {
    throw new TypeError('At least one suggestion field must be updated.')
  }

  const normalized = {}
  for (const [field, value] of entries) {
    if (!editableFields.has(field)) {
      throw new TypeError(`The "${field}" field cannot be updated.`)
    }

    if (field === 'status') {
      if (!SUGGESTION_STATUSES.includes(value)) {
        throw new TypeError('Choose a valid suggestion status.')
      }
      normalized[field] = value
    } else if (field === 'citizenName') {
      if (typeof value !== 'string') {
        throw new TypeError('Citizen name must be a string.')
      }
      normalized[field] = value.trim()
    } else {
      normalized[field] = requireText(value, field)
    }
  }

  if (
    normalized.category !== undefined &&
    !SUGGESTION_CATEGORIES.includes(normalized.category)
  ) {
    throw new TypeError('Choose a valid suggestion category.')
  }

  return normalized
}

export function getSuggestions() {
  const stored = readSuggestionsFromStorage()

  if (stored.status === 'valid') {
    return stored.suggestions
  }

  if (stored.status === 'invalid') {
    throw stored.error
  }

  const demoSuggestions = createDemoSuggestions()
  writeSuggestionsToStorage(demoSuggestions)
  return demoSuggestions
}

export function createSuggestion(input) {
  const suggestions = getSuggestions()
  const details = normalizeNewSuggestion(input)
  const now = new Date().toISOString()

  const suggestion = {
    id: getUniqueId(suggestions),
    ...details,
    status: DEFAULT_SUGGESTION_STATUS,
    createdAt: now,
    updatedAt: now,
  }

  if (!isSuggestionRecord(suggestion)) {
    throw new TypeError('The suggestion details are invalid.')
  }

  writeSuggestionsToStorage([...suggestions, suggestion])
  return suggestion
}

export function updateSuggestion(id, updates) {
  if (typeof id !== 'string' || id.trim().length === 0) {
    throw new TypeError('A suggestion ID is required.')
  }

  const suggestions = getSuggestions()
  const existing = suggestions.find((suggestion) => suggestion.id === id)
  if (!existing) {
    throw new Error(`Suggestion "${id}" was not found.`)
  }

  const updatedSuggestion = {
    ...existing,
    ...normalizeUpdates(updates),
    updatedAt: new Date().toISOString(),
  }

  if (!isSuggestionRecord(updatedSuggestion)) {
    throw new TypeError('The updated suggestion is invalid.')
  }

  writeSuggestionsToStorage(
    suggestions.map((suggestion) =>
      suggestion.id === id ? updatedSuggestion : suggestion,
    ),
  )
  return updatedSuggestion
}

export function deleteSuggestion(id) {
  if (typeof id !== 'string' || id.trim().length === 0) {
    throw new TypeError('A suggestion ID is required.')
  }

  const suggestions = getSuggestions()
  const deletedSuggestion = suggestions.find((suggestion) => suggestion.id === id)
  if (!deletedSuggestion) {
    throw new Error(`Suggestion "${id}" was not found.`)
  }

  writeSuggestionsToStorage(
    suggestions.filter((suggestion) => suggestion.id !== id),
  )
  return deletedSuggestion
}
