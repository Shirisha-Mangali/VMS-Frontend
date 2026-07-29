import { useState, type FormEvent } from 'react'
import EmployeeIdLookup from './EmployeeIdLookup'
import ErrorBanner from '../common/ErrorBanner'
import { assignRoles } from '../../api/roles'
import type { AppError } from '../../types/api'
import type { MasterRole, AssignRolesResult } from '../../types/role'

interface AssignRoleFormProps {
  masterRoles: MasterRole[]
  onSuccess: (result: AssignRolesResult) => void
}

function AssignRoleForm({ masterRoles, onSuccess }: AssignRoleFormProps) {
  const [employeeIdInput, setEmployeeIdInput] = useState('')
  const [resolvedEmployeeId, setResolvedEmployeeId] = useState<number | null>(null)
  const [selectedRoleIds, setSelectedRoleIds] = useState<string[]>([])
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState<AppError | null>(null)

  function toggleRole(roleId: string) {
    setSelectedRoleIds((prev) =>
      prev.includes(roleId) ? prev.filter((id) => id !== roleId) : [...prev, roleId],
    )
  }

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
    if (selectedRoleIds.length === 0) {
      setError({ status: 0, message: 'Select at least one role to assign.' })
      return
    }

    setSubmitting(true)
    try {
      const result = await assignRoles({ employeeId: resolvedEmployeeId, roleIds: selectedRoleIds })
      onSuccess(result)
      setEmployeeIdInput('')
      setResolvedEmployeeId(null)
      setSelectedRoleIds([])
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
      <h2 className="font-medium text-slate-900 dark:text-slate-100">Assign roles</h2>
      <EmployeeIdLookup
        value={employeeIdInput}
        onChange={setEmployeeIdInput}
        onResolvedChange={(resolved) => setResolvedEmployeeId(resolved?.employee.id ?? null)}
      />

      <fieldset className="space-y-1">
        <legend className="mb-1 text-sm font-medium text-slate-700 dark:text-slate-200">
          Roles to assign
        </legend>
        {masterRoles.map((role) => (
          <label key={role.id} className="flex items-center gap-2 text-sm">
            <input
              type="checkbox"
              checked={selectedRoleIds.includes(role.id)}
              onChange={() => toggleRole(role.id)}
            />
            {role.displayName}
          </label>
        ))}
      </fieldset>

      {error && <ErrorBanner error={error} />}

      <button
        type="submit"
        disabled={submitting}
        className="rounded-md bg-slate-900 px-3 py-1.5 text-sm font-medium text-white hover:bg-slate-700 disabled:opacity-50 dark:bg-slate-100 dark:text-slate-900"
      >
        {submitting ? 'Assigning…' : 'Assign roles'}
      </button>
    </form>
  )
}

export default AssignRoleForm
