import { Link } from 'react-router-dom'
import { useRoles } from '../hooks/useRoles'
import { ROUTES } from '../routes/routePaths'

function DashboardPage() {
  const { employee, roles, isAdmin, isFrontDesk } = useRoles()

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
          Welcome{employee ? `, ${employee.name}` : ''}
        </h1>
        <p className="text-sm text-slate-500">
          Roles: {roles.length > 0 ? roles.join(', ') : 'None assigned'}
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <Link
          to={ROUTES.INVITATIONS.NEW}
          className="rounded-lg border border-slate-200 p-4 hover:border-slate-400 dark:border-slate-700"
        >
          <h2 className="font-medium">Create an invitation</h2>
          <p className="mt-1 text-sm text-slate-500">
            Invite a visitor and notify the host, receiver, and front desk.
          </p>
        </Link>
        <Link
          to={ROUTES.INVITATIONS.MY}
          className="rounded-lg border border-slate-200 p-4 hover:border-slate-400 dark:border-slate-700"
        >
          <h2 className="font-medium">My invitations</h2>
          <p className="mt-1 text-sm text-slate-500">
            Reschedule, edit, or cancel invitations you've created.
          </p>
        </Link>
        <Link
          to={ROUTES.VISITS.MY_TODAY}
          className="rounded-lg border border-slate-200 p-4 hover:border-slate-400 dark:border-slate-700"
        >
          <h2 className="font-medium">My today's visits</h2>
          <p className="mt-1 text-sm text-slate-500">
            Visits today where you're the creator, host, or receiver.
          </p>
        </Link>

        {isFrontDesk && (
          <Link
            to={ROUTES.FRONT_DESK.TODAY}
            className="rounded-lg border border-slate-200 p-4 hover:border-slate-400 dark:border-slate-700"
          >
            <h2 className="font-medium">Front desk — today's visits</h2>
            <p className="mt-1 text-sm text-slate-500">
              Check visitors in and out with their OTPs.
            </p>
          </Link>
        )}

        {isAdmin && (
          <Link
            to={ROUTES.ADMIN.ROLES}
            className="rounded-lg border border-slate-200 p-4 hover:border-slate-400 dark:border-slate-700"
          >
            <h2 className="font-medium">Manage roles</h2>
            <p className="mt-1 text-sm text-slate-500">Assign or disable roles for employees.</p>
          </Link>
        )}
      </div>
    </div>
  )
}

export default DashboardPage
