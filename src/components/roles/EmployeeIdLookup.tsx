import { useState } from 'react'
import { getRolesByEmployee } from '../../api/roles'
import type { EmployeeRolesData } from '../../types/role'

interface EmployeeIdLookupProps {
  label?: string
  value: string
  onChange: (value: string) => void
  onResolvedChange: (resolved: EmployeeRolesData | null) => void
}

// Stopgap for the missing employee-directory endpoint: rather than a
// searchable picker (nothing to search against), this resolves a typed
// numeric employee ID to a real name via GET /api/roles/employee/:id on
// blur, so the admin gets a concrete identity check before submitting.
function EmployeeIdLookup({
  label = 'Employee ID',
  value,
  onChange,
  onResolvedChange,
}: EmployeeIdLookupProps) {
  const [status, setStatus] = useState<'idle' | 'loading' | 'found' | 'not-found'>('idle')
  const [resolvedName, setResolvedName] = useState<string | null>(null)

  async function handleBlur() {
    const trimmed = value.trim()
    if (!trimmed || !/^\d+$/.test(trimmed)) {
      setStatus('idle')
      setResolvedName(null)
      onResolvedChange(null)
      return
    }

    setStatus('loading')
    try {
      const data = await getRolesByEmployee(Number(trimmed))
      setResolvedName(data.employee.name)
      setStatus('found')
      onResolvedChange(data)
    } catch {
      setResolvedName(null)
      setStatus('not-found')
      onResolvedChange(null)
    }
  }

  return (
    <label className="block text-sm">
      <span className="mb-1 block font-medium text-slate-700 dark:text-slate-200">{label}</span>
      <input
        type="number"
        required
        value={value}
        onChange={(event) => {
          onChange(event.target.value)
          setStatus('idle')
          onResolvedChange(null)
        }}
        onBlur={handleBlur}
        className="w-full rounded-md border border-slate-300 p-2 dark:border-slate-600 dark:bg-slate-900"
      />
      {status === 'loading' && (
        <span className="mt-1 block text-xs text-slate-400">Looking up employee…</span>
      )}
      {status === 'found' && resolvedName && (
        <span className="mt-1 block text-xs text-emerald-600">Found: {resolvedName}</span>
      )}
      {status === 'not-found' && (
        <span className="mt-1 block text-xs text-red-600">
          No employee found with that ID (or lookup failed).
        </span>
      )}
    </label>
  )
}

export default EmployeeIdLookup
