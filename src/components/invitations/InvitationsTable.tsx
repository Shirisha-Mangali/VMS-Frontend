import type { InvitationSummary } from '../../types/invitation'
import StatusBadge from '../common/StatusBadge'
import EmptyState from '../common/EmptyState'
import { formatTimeForDisplay } from '../../utils/time'

interface InvitationsTableProps {
  invitations: InvitationSummary[]
  showCreatedBy?: boolean
  onReschedule?: (invitation: InvitationSummary) => void
  onEdit?: (invitation: InvitationSummary) => void
  onCancel?: (invitation: InvitationSummary) => void
  onRowClick?: (invitation: InvitationSummary) => void
}

function InvitationsTable({
  invitations,
  showCreatedBy = false,
  onReschedule,
  onEdit,
  onCancel,
  onRowClick,
}: InvitationsTableProps) {
  if (invitations.length === 0) {
    return <EmptyState message="No invitations found." />
  }

  const hasActions = Boolean(onReschedule || onEdit || onCancel)

  return (
    <div className="overflow-x-auto rounded-lg border border-slate-200 dark:border-slate-700">
      <table className="min-w-full divide-y divide-slate-200 text-sm dark:divide-slate-700">
        <thead className="bg-slate-50 text-left text-xs font-semibold uppercase text-slate-500 dark:bg-slate-800">
          <tr>
            <th className="px-3 py-2">Visitor</th>
            <th className="px-3 py-2">Date</th>
            <th className="px-3 py-2">Time</th>
            <th className="px-3 py-2">Status</th>
            {showCreatedBy && <th className="px-3 py-2">Created by</th>}
            {hasActions && <th className="px-3 py-2">Actions</th>}
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
          {invitations.map((invitation) => {
            const canAct = invitation.status === 'INVITED'
            return (
              <tr
                key={invitation.invitationId}
                className={
                  onRowClick ? 'cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-800' : ''
                }
                onClick={onRowClick ? () => onRowClick(invitation) : undefined}
              >
                <td className="px-3 py-2">
                  <div className="font-medium text-slate-900 dark:text-slate-100">
                    {invitation.visitorName}
                  </div>
                  <div className="text-xs text-slate-500">{invitation.visitorEmail}</div>
                </td>
                <td className="px-3 py-2">{invitation.visitDate}</td>
                <td className="px-3 py-2">
                  {formatTimeForDisplay(invitation.visitTimeFrom)} &ndash;{' '}
                  {formatTimeForDisplay(invitation.visitTimeTo)}
                </td>
                <td className="px-3 py-2">
                  <StatusBadge status={invitation.status} />
                </td>
                {showCreatedBy && <td className="px-3 py-2">{invitation.createdBy ?? '—'}</td>}
                {hasActions && (
                  <td className="px-3 py-2">
                    <div className="flex gap-2" onClick={(event) => event.stopPropagation()}>
                      {onReschedule && canAct && (
                        <button
                          type="button"
                          className="text-xs font-medium text-blue-600 hover:underline"
                          onClick={() => onReschedule(invitation)}
                        >
                          Reschedule
                        </button>
                      )}
                      {onEdit && canAct && (
                        <button
                          type="button"
                          className="text-xs font-medium text-blue-600 hover:underline"
                          onClick={() => onEdit(invitation)}
                        >
                          Edit
                        </button>
                      )}
                      {onCancel && canAct && (
                        <button
                          type="button"
                          className="text-xs font-medium text-red-600 hover:underline"
                          onClick={() => onCancel(invitation)}
                        >
                          Cancel
                        </button>
                      )}
                    </div>
                  </td>
                )}
              </tr>
            )
          })}
        </tbody>
      </table>
    </div>
  )
}

export default InvitationsTable
