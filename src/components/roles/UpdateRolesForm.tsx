import { useState, type FormEvent } from 'react'
import EmployeeIdLookup from './EmployeeIdLookup'
import ErrorBanner from '../common/ErrorBanner'
import { updateEmployeeRoles } from '../../api/roles'
import type { AppError } from '../../types/api'
import type { MasterRole, EmployeeRolesData, UpdateRolesResult } from '../../types/role'

interface UpdateRolesFormProps {
  masterRoles: MasterRole[]
  onSuccess: (result: UpdateRolesResult) => void
}

function UpdateRolesForm({ masterRoles, onSuccess }: UpdateRolesFormProps) {
  const [employeeIdInput, setEmployeeIdInput] = useState('')
  const [resolvedEmployeeId, setResolvedEmployeeId] = useState<number | null>(null)
  const [currentRoles, setCurrentRoles] = useState<EmployeeRolesData['roles']>([])
  const [assignRoleIds, setAssignRoleIds] = useState<string[]>([])
  const [disableRoleIds, setDisableRoleIds] = useState<string[]>([])
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState<AppError | null>(null)

  const currentRoleIds = new Set(currentRoles.map((role) => role.roleId))
  const assignableRoles = masterRoles.filter((role) => !currentRoleIds.has(role.id))

  function toggleAssign(roleId: string) {
    setAssignRoleIds((prev) =>
      prev.includes(roleId) ? prev.filter((id) => id !== roleId) : [...prev, roleId],
    )
  }

  function toggleDisable(roleId: string) {
    setDisableRoleIds((prev) =>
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
    if (assignRoleIds.length === 0 && disableRoleIds.length === 0) {
      setError({ status: 0, message: 'Select at least one role to assign or disable.' })
      return
    }

    setSubmitting(true)
    try {
      const result = await updateEmployeeRoles({
        employeeId: resolvedEmployeeId,
        assignRoleIds: assignRoleIds.length > 0 ? assignRoleIds : undefined,
        disableRoleIds: disableRoleIds.length > 0 ? disableRoleIds : undefined,
      })
      onSuccess(result)
      setAssignRoleIds([])
      setDisableRoleIds([])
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
      <h2 className="font-medium text-slate-900 dark:text-slate-100">Update roles</h2>
      <EmployeeIdLookup
        value={employeeIdInput}
        onChange={setEmployeeIdInput}
        onResolvedChange={(resolved) => {
          setResolvedEmployeeId(resolved?.employee.id ?? null)
          setCurrentRoles(resolved?.roles ?? [])
          setAssignRoleIds([])
          setDisableRoleIds([])
        }}
      />

      {resolvedEmployeeId && (
        <>
          <fieldset className="space-y-1">
            <legend className="mb-1 text-sm font-medium text-slate-700 dark:text-slate-200">
              Assign (currently unassigned roles)
            </legend>
            {assignableRoles.length === 0 && (
              <p className="text-xs text-slate-400">All roles already assigned.</p>
            )}
            {assignableRoles.map((role) => (
              <label key={role.id} className="flex items-center gap-2 text-sm">
                <input
                  type="checkbox"
                  checked={assignRoleIds.includes(role.id)}
                  onChange={() => toggleAssign(role.id)}
                />
                {role.displayName}
              </label>
            ))}
          </fieldset>

          <fieldset className="space-y-1">
            <legend className="mb-1 text-sm font-medium text-slate-700 dark:text-slate-200">
              Disable (currently active roles)
            </legend>
            {currentRoles.length === 0 && (
              <p className="text-xs text-slate-400">No active roles to disable.</p>
            )}
            {currentRoles.map((role) => (
              <label key={role.roleId} className="flex items-center gap-2 text-sm">
                <input
                  type="checkbox"
                  checked={disableRoleIds.includes(role.roleId)}
                  onChange={() => toggleDisable(role.roleId)}
                />
                {role.displayName}
              </label>
            ))}
          </fieldset>
        </>
      )}

      {error && <ErrorBanner error={error} />}

      <button
        type="submit"
        disabled={submitting}
        className="rounded-md bg-slate-900 px-3 py-1.5 text-sm font-medium text-white hover:bg-slate-700 disabled:opacity-50 dark:bg-slate-100 dark:text-slate-900"
      >
        {submitting ? 'Saving…' : 'Save changes'}
      </button>
    </form>
  )
}

export default UpdateRolesForm
