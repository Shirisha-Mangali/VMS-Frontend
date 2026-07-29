// Plain, framework-agnostic token storage. Both the axios client and
// AuthContext depend only on this module — never on how the token was
// obtained — so swapping the dev-mode paste-a-token flow for real MSAL
// later only means changing what calls setToken/clearToken, not this file.

const STORAGE_KEY = 'vms_auth_token'

let currentToken: string | null = null

try {
  currentToken = sessionStorage.getItem(STORAGE_KEY)
} catch {
  currentToken = null
}

export function getToken(): string | null {
  return currentToken
}

export function setToken(token: string): void {
  currentToken = token
  try {
    sessionStorage.setItem(STORAGE_KEY, token)
  } catch {
    // sessionStorage unavailable (e.g. private mode) — keep the in-memory value only.
  }
}

export function clearToken(): void {
  currentToken = null
  try {
    sessionStorage.removeItem(STORAGE_KEY)
  } catch {
    // ignore
  }
}
