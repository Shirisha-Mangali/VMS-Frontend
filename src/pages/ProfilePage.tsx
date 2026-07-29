import { useRoles } from '../hooks/useRoles'
import LoadingSpinner from '../components/common/LoadingSpinner'
import ErrorBanner from '../components/common/ErrorBanner'

function ProfilePage() {
  const { employee, roles, loading, error } = useRoles()

  if (loading) return <LoadingSpinner label="Loading your profile…" />
  if (error) return <ErrorBanner error={error} />
  if (!employee) return <ErrorBanner error="No profile found for the signed-in employee." />

  return (
    <div className="max-w-md space-y-4">
      <h1 className="text-lg font-semibold text-slate-900 dark:text-slate-100">Profile</h1>
      <dl className="space-y-2 rounded-lg border border-slate-200 p-4 text-sm dark:border-slate-700">
        <div className="flex justify-between">
          <dt className="text-slate-500">Name</dt>
          <dd className="font-medium">{employee.name}</dd>
        </div>
        <div className="flex justify-between">
          <dt className="text-slate-500">Email</dt>
          <dd className="font-medium">{employee.email}</dd>
        </div>
        <div className="flex justify-between">
          <dt className="text-slate-500">Employee ID</dt>
          <dd className="font-medium">{employee.employeeId}</dd>
        </div>
        <div className="flex justify-between">
          <dt className="text-slate-500">Roles</dt>
          <dd className="font-medium">{roles.length > 0 ? roles.join(', ') : 'None assigned'}</dd>
        </div>
      </dl>
    </div>
  )
}

export default ProfilePage
