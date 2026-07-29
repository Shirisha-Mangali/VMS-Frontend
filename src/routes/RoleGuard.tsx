import type { ReactNode } from 'react'
import { useRoles } from '../hooks/useRoles'
import LoadingSpinner from '../components/common/LoadingSpinner'
import ForbiddenPage from '../pages/ForbiddenPage'

interface RoleGuardProps {
  allowedRoles: string[]
  children: ReactNode
}

// Renders ForbiddenPage in place (rather than redirecting) so a user who
// navigates directly to a URL they lack the role for gets a clear reason,
// not a silent bounce.
function RoleGuard({ allowedRoles, children }: RoleGuardProps) {
  const { roles, loading } = useRoles()

  if (loading) {
    return <LoadingSpinner label="Checking your permissions…" />
  }

  const hasAccess = roles.some((role) => allowedRoles.includes(role))
  if (!hasAccess) {
    return <ForbiddenPage />
  }

  return <>{children}</>
}

export default RoleGuard
