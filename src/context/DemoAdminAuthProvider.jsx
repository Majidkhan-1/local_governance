import { useCallback, useMemo, useState } from 'react'
import { DemoAdminAuthContext } from './DemoAdminAuthContext.js'
import {
  hasDemoAdminSession,
  signInDemoAdmin,
  signOutDemoAdmin,
} from '../services/demoAuthService.js'

function getErrorMessage(error) {
  return error instanceof Error ? error.message : String(error)
}

function createInitialState() {
  try {
    return { isAuthenticated: hasDemoAdminSession(), error: null }
  } catch (error) {
    return { isAuthenticated: false, error: getErrorMessage(error) }
  }
}

export function DemoAdminAuthProvider({ children }) {
  const [state, setState] = useState(createInitialState)

  const login = useCallback((credentials) => {
    try {
      const isAuthenticated = signInDemoAdmin(credentials)
      setState({ isAuthenticated, error: null })
      return isAuthenticated
    } catch (error) {
      setState({ isAuthenticated: false, error: getErrorMessage(error) })
      throw error
    }
  }, [])

  const logout = useCallback(() => {
    try {
      signOutDemoAdmin()
      setState({ isAuthenticated: false, error: null })
    } catch (error) {
      setState((current) => ({ ...current, error: getErrorMessage(error) }))
      throw error
    }
  }, [])

  const value = useMemo(
    () => ({
      isAuthenticated: state.isAuthenticated,
      error: state.error,
      login,
      logout,
    }),
    [state, login, logout],
  )

  return (
    <DemoAdminAuthContext.Provider value={value}>
      {children}
    </DemoAdminAuthContext.Provider>
  )
}
