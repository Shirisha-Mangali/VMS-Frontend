import type { TodayVisitRow } from '../../types/visit'
import StatusBadge from '../common/StatusBadge'
import EmptyState from '../common/EmptyState'
import { formatTimeForDisplay } from '../../utils/time'

interface TodayVisitsTableProps {
  visits: TodayVisitRow[]
  onCheckIn?: (visit: TodayVisitRow) => void
  onCheckOut?: (visit: TodayVisitRow) => void
}

function TodayVisitsTable({ visits, onCheckIn, onCheckOut }: TodayVisitsTableProps) {
  if (visits.length === 0) {
    return <EmptyState message="No visits scheduled for today." />
  }

  const hasActions = Boolean(onCheckIn || onCheckOut)

  return (
    <div className="overflow-x-auto rounded-lg border border-slate-200 dark:border-slate-700">
      <table className="min-w-full divide-y divide-slate-200 text-sm dark:divide-slate-700">
        <thead className="bg-slate-50 text-left text-xs font-semibold uppercase text-slate-500 dark:bg-slate-800">
          <tr>
            <th className="px-3 py-2">Visitor</th>
            <th className="px-3 py-2">Time</th>
            <th className="px-3 py-2">Purpose</th>
            <th className="px-3 py-2">Status</th>
            {hasActions && <th className="px-3 py-2">Actions</th>}
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
          {visits.map((visit) => (
            <tr key={visit.invitationId}>
              <td className="px-3 py-2">
                <div className="font-medium text-slate-900 dark:text-slate-100">
                  {visit.visitorName}
                </div>
                <div className="text-xs text-slate-500">{visit.visitorEmail}</div>
              </td>
              <td className="px-3 py-2">
                {formatTimeForDisplay(visit.visitTimeFrom)} &ndash;{' '}
                {formatTimeForDisplay(visit.visitTimeTo)}
              </td>
              <td className="px-3 py-2">{visit.purpose}</td>
              <td className="px-3 py-2">
                <StatusBadge status={visit.status} />
              </td>
              {hasActions && (
                <td className="px-3 py-2">
                  {onCheckIn && visit.status === 'INVITED' && (
                    <button
                      type="button"
                      className="text-xs font-medium text-blue-600 hover:underline"
                      onClick={() => onCheckIn(visit)}
                    >
                      Check in
                    </button>
                  )}
                  {onCheckOut && visit.status === 'CHECKED_IN' && (
                    <button
                      type="button"
                      className="text-xs font-medium text-blue-600 hover:underline"
                      onClick={() => onCheckOut(visit)}
                    >
                      Check out
                    </button>
                  )}
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default TodayVisitsTable
