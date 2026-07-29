import { Link } from 'react-router-dom'
import type { RoleAssignmentRow } from '../../types/role'
import EmptyState from '../common/EmptyState'
import { ROUTES } from '../../routes/routePaths'

interface RoleAssignmentsTableProps {
  assignments: RoleAssignmentRow[]
}

function RoleAssignmentsTable({ assignments }: RoleAssignmentsTableProps) {
  if (assignments.length === 0) {
    return <EmptyState message="No active role assignments." />
  }

  return (
    <div className="overflow-x-auto rounded-lg border border-slate-200 dark:border-slate-700">
      <table className="min-w-full divide-y divide-slate-200 text-sm dark:divide-slate-700">
        <thead className="bg-slate-50 text-left text-xs font-semibold uppercase text-slate-500 dark:bg-slate-800">
          <tr>
            <th className="px-3 py-2">Employee</th>
            <th className="px-3 py-2">Role</th>
            <th className="px-3 py-2">Assigned</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
          {assignments.map((assignment) => (
            <tr key={`${assignment.employeeId}-${assignment.roleId}`}>
              <td className="px-3 py-2">
                <Link
                  to={ROUTES.ADMIN.employeeRoles(assignment.employeeId)}
                  className="font-medium text-blue-600 hover:underline"
                >
                  {assignment.employeeName}
                </Link>
                <div className="text-xs text-slate-500">{assignment.employeeEmail}</div>
              </td>
              <td className="px-3 py-2">{assignment.displayName}</td>
              <td className="px-3 py-2">{new Date(assignment.assignedAt).toLocaleDateString()}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default RoleAssignmentsTable
