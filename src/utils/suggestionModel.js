import { SUGGESTION_CATEGORIES, SUGGESTION_STATUSES } from './constants.js'

function isValidTimestamp(value) {
  return typeof value === 'string' && !Number.isNaN(Date.parse(value))
}

export function isSuggestionRecord(value) {
  return (
    value !== null &&
    typeof value === 'object' &&
    !Array.isArray(value) &&
    typeof value.id === 'string' &&
    value.id.trim().length > 0 &&
    typeof value.title === 'string' &&
    typeof value.category === 'string' &&
    SUGGESTION_CATEGORIES.includes(value.category) &&
    typeof value.description === 'string' &&
    typeof value.area === 'string' &&
    typeof value.citizenName === 'string' &&
    SUGGESTION_STATUSES.includes(value.status) &&
    isValidTimestamp(value.createdAt) &&
    isValidTimestamp(value.updatedAt)
  )
}
