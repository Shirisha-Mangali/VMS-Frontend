import { useContext } from 'react'
import { RoleContext, type RoleContextValue } from '../context/RoleContext'

export interface UseRolesResult extends RoleContextValue {
  isAdmin: boolean
  isFrontDesk: boolean
}

// Roles are not mutually exclusive (an employee can be ADMIN and FRONT_DESK
// at once) — always check membership via hasRole/isAdmin/isFrontDesk,
// never assume a single role.
export function useRoles(): UseRolesResult {
  const ctx = useContext(RoleContext)
  if (!ctx) {
    throw new Error('useRoles must be used within a RoleProvider')
  }
  return {
    ...ctx,
    isAdmin: ctx.hasRole('ADMIN'),
    isFrontDesk: ctx.hasRole('FRONT_DESK'),
  }
}
