import { createContext } from 'react'
import type { MyEmployeeProfile } from '../types/role'
import type { AppError } from '../types/api'

export interface RoleContextValue {
  employee: MyEmployeeProfile | null
  roles: string[]
  loading: boolean
  error: AppError | null
  hasRole: (name: string) => boolean
  refetch: () => void
}

export const RoleContext = createContext<RoleContextValue | null>(null)
