import {
  DEMO_ADMIN_EMAIL,
  DEMO_ADMIN_PASSWORD,
  DEMO_ADMIN_USERNAME,
} from '../utils/constants.js'

const DEMO_SESSION_KEY = 'local-governance-demo-admin-session'

function getErrorMessage(error) {
  return error instanceof Error ? error.message : String(error)
}

function getSessionStorage() {
  if (typeof window === 'undefined') {
    throw new Error('Demo admin sessions are only available in a browser.')
  }

  return window.sessionStorage
}

export function hasDemoAdminSession() {
  try {
    return getSessionStorage().getItem(DEMO_SESSION_KEY) === 'active'
  } catch (error) {
    throw new Error(`Unable to read the demo admin session: ${getErrorMessage(error)}`)
  }
}

export function signInDemoAdmin({ identifier, password }) {
  if (typeof identifier !== 'string' || typeof password !== 'string') {
    return false
  }

  const normalizedIdentifier = identifier.trim().toLowerCase()
  const validIdentifiers = [
    DEMO_ADMIN_EMAIL.toLowerCase(),
    DEMO_ADMIN_USERNAME.toLowerCase(),
  ]

  if (
    !validIdentifiers.includes(normalizedIdentifier) ||
    password !== DEMO_ADMIN_PASSWORD
  ) {
    return false
  }

  try {
    getSessionStorage().setItem(DEMO_SESSION_KEY, 'active')
    return true
  } catch (error) {
    throw new Error(`Unable to start the demo admin session: ${getErrorMessage(error)}`)
  }
}

export function signOutDemoAdmin() {
  try {
    getSessionStorage().removeItem(DEMO_SESSION_KEY)
  } catch (error) {
    throw new Error(`Unable to end the demo admin session: ${getErrorMessage(error)}`)
  }
}
