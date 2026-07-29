import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { getRolesByEmployee } from '../../api/roles'
import LoadingSpinner from '../../components/common/LoadingSpinner'
import ErrorBanner from '../../components/common/ErrorBanner'
import EmptyState from '../../components/common/EmptyState'
import type { AppError } from '../../types/api'
import type { EmployeeRolesData } from '../../types/role'

function AdminEmployeeRolesPage() {
  const { employeeId } = useParams<{ employeeId: string }>()
  const [data, setData] = useState<EmployeeRolesData | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<AppError | null>(null)

  useEffect(() => {
    if (!employeeId) return
    let cancelled = false
    setLoading(true)
    setError(null)

    getRolesByEmployee(Number(employeeId))
      .then((result) => {
        if (!cancelled) setData(result)
      })
      .catch((err: AppError) => {
        if (!cancelled) setError(err)
      })
      .finally(() => {
        if (!cancelled) setLoading(false)
      })

    return () => {
      cancelled = true
    }
  }, [employeeId])

  if (loading) return <LoadingSpinner label="Loading employee roles…" />
  if (error) return <ErrorBanner error={error} />
  if (!data) return null

  return (
    <div className="space-y-4">
      <h1 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
        Roles — {data.employee.name}
      </h1>

      {data.roles.length === 0 ? (
        <EmptyState message="This employee has no active roles." />
      ) : (
        <div className="overflow-x-auto rounded-lg border border-slate-200 dark:border-slate-700">
          <table className="min-w-full divide-y divide-slate-200 text-sm dark:divide-slate-700">
            <thead className="bg-slate-50 text-left text-xs font-semibold uppercase text-slate-500 dark:bg-slate-800">
              <tr>
                <th className="px-3 py-2">Role</th>
                <th className="px-3 py-2">Assigned</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {data.roles.map((role) => (
                <tr key={role.roleId}>
                  <td className="px-3 py-2">{role.displayName}</td>
                  <td className="px-3 py-2">{new Date(role.assignedAt).toLocaleDateString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}

export default AdminEmployeeRolesPage
