import { useContext } from 'react'
import { DemoAdminAuthContext } from '../context/DemoAdminAuthContext.js'

function useDemoAdminAuth() {
  const context = useContext(DemoAdminAuthContext)

  if (context === undefined) {
    throw new Error('useDemoAdminAuth must be used within a DemoAdminAuthProvider.')
  }

  return context
}

export default useDemoAdminAuth
