import { useState, type FormEvent } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../../hooks/useAuth'
import { ROUTES } from '../../routes/routePaths'
import ErrorBanner from '../common/ErrorBanner'
import type { AppError } from '../../types/api'

interface LocationState {
  from?: { pathname: string }
}

function LoginForm() {
  const { login } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()

  const [token, setToken] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState<AppError | null>(null)

  async function handleSubmit(event: FormEvent) {
    event.preventDefault()

    const trimmed = token.trim()
    if (!trimmed || trimmed.split('.').length !== 3) {
      setError({
        status: 0,
        message: "That doesn't look like a JWT — it should have three dot-separated parts.",
      })
      return
    }

    setSubmitting(true)
    setError(null)
    try {
      await login(trimmed)
      const state = location.state as LocationState | null
      navigate(state?.from?.pathname ?? ROUTES.HOME, { replace: true })
    } catch (err) {
      setError(err as AppError)
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="w-full max-w-md space-y-4">
      <div>
        <label
          htmlFor="token"
          className="mb-1 block text-sm font-medium text-slate-700 dark:text-slate-200"
        >
          Bearer token
        </label>
        <textarea
          id="token"
          value={token}
          onChange={(event) => setToken(event.target.value)}
          rows={5}
          placeholder="Paste a real access token issued by the configured Azure AD tenant (e.g. via az cli or Postman)"
          className="w-full rounded-md border border-slate-300 p-2 font-mono text-xs focus:border-slate-500 focus:outline-none dark:border-slate-600 dark:bg-slate-900"
          required
        />
        <p className="mt-1 text-xs text-slate-400">
          This is a temporary dev-mode login. The token must be a genuine one from the backend's
          configured identity provider that resolves to an active employee — it is verified
          server-side against real JWKS keys, not mocked.
        </p>
      </div>

      {error && <ErrorBanner error={error} />}

      <button
        type="submit"
        disabled={submitting}
        className="w-full rounded-md bg-slate-900 px-4 py-2 text-sm font-medium text-white hover:bg-slate-700 disabled:opacity-50 dark:bg-slate-100 dark:text-slate-900"
      >
        {submitting ? 'Signing in…' : 'Sign in'}
      </button>
    </form>
  )
}

export default LoginForm
