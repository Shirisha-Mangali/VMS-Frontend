import { useCallback, useEffect, useState, type ReactNode } from 'react'
import { AuthContext } from './AuthContext'
import { getToken, setToken as storeToken, clearToken as clearStoredToken } from '../api/tokenStore'
import { registerUnauthorizedHandler } from '../api/client'
import { getMyRoles } from '../api/roles'
import type { AppError } from '../types/api'

export function AuthProvider({ children }: { children: ReactNode }) {
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [isBootstrapping, setIsBootstrapping] = useState(true)

  const logout = useCallback(() => {
    clearStoredToken()
    setIsAuthenticated(false)
  }, [])

  const login = useCallback(async (token: string) => {
    const trimmed = token.trim()
    storeToken(trimmed)
    try {
      // Calling GET /api/roles/me here both validates the token against the
      // real backend/JWKS and confirms it maps to an active employee row.
      await getMyRoles()
    } catch (err) {
      clearStoredToken()
      setIsAuthenticated(false)
      throw err as AppError
    }
    setIsAuthenticated(true)
  }, [])

  useEffect(() => {
    registerUnauthorizedHandler(logout)
  }, [logout])

  // On first mount, if a token survived a page reload (sessionStorage),
  // re-validate it before treating the user as signed in.
  useEffect(() => {
    const existing = getToken()
    if (!existing) {
      setIsBootstrapping(false)
      return
    }

    let cancelled = false
    getMyRoles()
      .then(() => {
        if (!cancelled) setIsAuthenticated(true)
      })
      .catch(() => {
        if (!cancelled) clearStoredToken()
      })
      .finally(() => {
        if (!cancelled) setIsBootstrapping(false)
      })

    return () => {
      cancelled = true
    }
  }, [])

  return (
    <AuthContext.Provider value={{ isAuthenticated, isBootstrapping, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}
