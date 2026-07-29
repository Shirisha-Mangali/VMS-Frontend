import { useState, type FormEvent } from 'react'
import EmployeeIdLookup from './EmployeeIdLookup'
import ErrorBanner from '../common/ErrorBanner'
import { disableAllRoles } from '../../api/roles'
import type { AppError } from '../../types/api'
import type { DisableAllRolesResult } from '../../types/role'

interface DisableAllRolesFormProps {
  onSuccess: (result: DisableAllRolesResult) => void
}

function DisableAllRolesForm({ onSuccess }: DisableAllRolesFormProps) {
  const [employeeIdInput, setEmployeeIdInput] = useState('')
  const [resolvedEmployeeId, setResolvedEmployeeId] = useState<number | null>(null)
  const [resolvedName, setResolvedName] = useState<string | null>(null)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState<AppError | null>(null)

  async function handleSubmit(event: FormEvent) {
    event.preventDefault()
    setError(null)

    if (!resolvedEmployeeId) {
      setError({
        status: 0,
        message: 'Enter a valid employee ID and let it resolve before submitting.',
      })
      return
    }

    setSubmitting(true)
    try {
      const result = await disableAllRoles({ employeeId: resolvedEmployeeId })
      onSuccess(result)
      setEmployeeIdInput('')
      setResolvedEmployeeId(null)
      setResolvedName(null)
    } catch (err) {
      setError(err as AppError)
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="max-w-md space-y-3 rounded-lg border border-slate-200 p-4 dark:border-slate-700"
    >
      <h2 className="font-medium text-slate-900 dark:text-slate-100">Disable all roles</h2>
      <EmployeeIdLookup
        value={employeeIdInput}
        onChange={setEmployeeIdInput}
        onResolvedChange={(resolved) => {
          setResolvedEmployeeId(resolved?.employee.id ?? null)
          setResolvedName(resolved?.employee.name ?? null)
        }}
      />
      {resolvedName && (
        <p className="text-xs text-amber-600">
          This will disable every active role currently held by {resolvedName}.
        </p>
      )}

      {error && <ErrorBanner error={error} />}

      <button
        type="submit"
        disabled={submitting}
        className="rounded-md bg-red-600 px-3 py-1.5 text-sm font-medium text-white hover:bg-red-700 disabled:opacity-50"
      >
        {submitting ? 'Disabling…' : 'Disable all roles'}
      </button>
    </form>
  )
}

export default DisableAllRolesForm
