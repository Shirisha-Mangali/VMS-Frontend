import { createContext } from 'react'

export interface AuthContextValue {
  isAuthenticated: boolean
  // True only while the very first token (rehydrated from sessionStorage
  // or just pasted in) is being validated against the backend.
  isBootstrapping: boolean
  login: (token: string) => Promise<void>
  logout: () => void
}

export const AuthContext = createContext<AuthContextValue | null>(null)
