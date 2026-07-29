import { useCallback, useEffect, useState } from 'react'
import { getMasterRoles, getAllRoleAssignments } from '../../api/roles'
import LoadingSpinner from '../../components/common/LoadingSpinner'
import ErrorBanner from '../../components/common/ErrorBanner'
import MasterRolesTable from '../../components/roles/MasterRolesTable'
import RoleAssignmentsTable from '../../components/roles/RoleAssignmentsTable'
import AssignRoleForm from '../../components/roles/AssignRoleForm'
import DisableAllRolesForm from '../../components/roles/DisableAllRolesForm'
import UpdateRolesForm from '../../components/roles/UpdateRolesForm'
import type { AppError } from '../../types/api'
import type { MasterRole, RoleAssignmentRow } from '../../types/role'

function AdminRoleAssignmentsPage() {
  const [masterRoles, setMasterRoles] = useState<MasterRole[]>([])
  const [assignments, setAssignments] = useState<RoleAssignmentRow[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<AppError | null>(null)
  const [reloadToken, setReloadToken] = useState(0)
  const [successMessage, setSuccessMessage] = useState<string | null>(null)

  const reload = useCallback((message: string) => {
    setSuccessMessage(message)
    setReloadToken((t) => t + 1)
  }, [])

  useEffect(() => {
    let cancelled = false
    setLoading(true)
    setError(null)

    Promise.all([getMasterRoles(), getAllRoleAssignments()])
      .then(([roles, allAssignments]) => {
        if (cancelled) return
        setMasterRoles(roles)
        setAssignments(allAssignments)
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
  }, [reloadToken])

  if (loading) return <LoadingSpinner label="Loading roles…" />
  if (error) return <ErrorBanner error={error} />

  return (
    <div className="space-y-6">
      <h1 className="text-lg font-semibold text-slate-900 dark:text-slate-100">Role Assignments</h1>

      {successMessage && (
        <div className="rounded-md border border-emerald-200 bg-emerald-50 px-4 py-2 text-sm text-emerald-800">
          {successMessage}
        </div>
      )}

      <div className="grid gap-4 lg:grid-cols-3">
        <AssignRoleForm masterRoles={masterRoles} onSuccess={() => reload('Roles assigned.')} />
        <DisableAllRolesForm onSuccess={() => reload('All roles disabled for that employee.')} />
        <UpdateRolesForm masterRoles={masterRoles} onSuccess={() => reload('Roles updated.')} />
      </div>

      <div>
        <h2 className="mb-2 font-medium text-slate-900 dark:text-slate-100">Master roles</h2>
        <MasterRolesTable roles={masterRoles} />
      </div>

      <div>
        <h2 className="mb-2 font-medium text-slate-900 dark:text-slate-100">Active assignments</h2>
        <RoleAssignmentsTable assignments={assignments} />
      </div>
    </div>
  )
}

export default AdminRoleAssignmentsPage
