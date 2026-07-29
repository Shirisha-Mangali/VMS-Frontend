import type { AllVisitRow } from '../../types/visit'
import StatusBadge from '../common/StatusBadge'
import EmptyState from '../common/EmptyState'

interface AllVisitsTableProps {
  visits: AllVisitRow[]
}

function formatTimestamp(value: string | null): string {
  if (!value) return '—'
  return new Date(value).toLocaleString()
}

function AllVisitsTable({ visits }: AllVisitsTableProps) {
  if (visits.length === 0) {
    return <EmptyState message="No visits found." />
  }

  return (
    <div className="overflow-x-auto rounded-lg border border-slate-200 dark:border-slate-700">
      <table className="min-w-full divide-y divide-slate-200 text-sm dark:divide-slate-700">
        <thead className="bg-slate-50 text-left text-xs font-semibold uppercase text-slate-500 dark:bg-slate-800">
          <tr>
            <th className="px-3 py-2">Visitor</th>
            <th className="px-3 py-2">Checked in</th>
            <th className="px-3 py-2">Checked out</th>
            <th className="px-3 py-2">Status</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
          {visits.map((visit) => (
            <tr key={visit.invitationId}>
              <td className="px-3 py-2 font-medium text-slate-900 dark:text-slate-100">
                {visit.visitorName}
              </td>
              <td className="px-3 py-2">{formatTimestamp(visit.checkinTime)}</td>
              <td className="px-3 py-2">{formatTimestamp(visit.checkoutTime)}</td>
              <td className="px-3 py-2">
                <StatusBadge status={visit.status} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default AllVisitsTable
