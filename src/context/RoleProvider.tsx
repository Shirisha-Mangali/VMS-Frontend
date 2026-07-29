import { useCallback, useContext, useEffect, useState, type ReactNode } from 'react'
import { AuthContext } from './AuthContext'
import { RoleContext } from './RoleContext'
import { getMyRoles } from '../api/roles'
import type { MyEmployeeProfile } from '../types/role'
import type { AppError } from '../types/api'

export function RoleProvider({ children }: { children: ReactNode }) {
  const auth = useContext(AuthContext)
  const isAuthenticated = auth?.isAuthenticated ?? false

  const [employee, setEmployee] = useState<MyEmployeeProfile | null>(null)
  const [roles, setRoles] = useState<string[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<AppError | null>(null)
  const [version, setVersion] = useState(0)

  const refetch = useCallback(() => setVersion((v) => v + 1), [])

  useEffect(() => {
    if (!isAuthenticated) {
      setEmployee(null)
      setRoles([])
      setLoading(false)
      setError(null)
      return
    }

    let cancelled = false
    setLoading(true)
    setError(null)

    getMyRoles()
      .then((data) => {
        if (cancelled) return
        setEmployee(data.employee)
        setRoles(data.roles)
      })
      .catch((err: AppError) => {
        if (cancelled) return
        setError(err)
      })
      .finally(() => {
        if (!cancelled) setLoading(false)
      })

    return () => {
      cancelled = true
    }
  }, [isAuthenticated, version])

  const hasRole = useCallback((name: string) => roles.includes(name), [roles])

  return (
    <RoleContext.Provider value={{ employee, roles, loading, error, hasRole, refetch }}>
      {children}
    </RoleContext.Provider>
  )
}
