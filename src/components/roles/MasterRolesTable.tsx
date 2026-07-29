import type { MasterRole } from '../../types/role'
import EmptyState from '../common/EmptyState'

interface MasterRolesTableProps {
  roles: MasterRole[]
}

function MasterRolesTable({ roles }: MasterRolesTableProps) {
  if (roles.length === 0) {
    return <EmptyState message="No roles defined." />
  }

  return (
    <div className="overflow-x-auto rounded-lg border border-slate-200 dark:border-slate-700">
      <table className="min-w-full divide-y divide-slate-200 text-sm dark:divide-slate-700">
        <thead className="bg-slate-50 text-left text-xs font-semibold uppercase text-slate-500 dark:bg-slate-800">
          <tr>
            <th className="px-3 py-2">Name</th>
            <th className="px-3 py-2">Display name</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
          {roles.map((role) => (
            <tr key={role.id}>
              <td className="px-3 py-2 font-mono text-xs">{role.name}</td>
              <td className="px-3 py-2">{role.displayName}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default MasterRolesTable
