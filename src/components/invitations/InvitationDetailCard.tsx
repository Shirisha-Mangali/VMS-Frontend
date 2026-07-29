import StatusBadge from '../common/StatusBadge'
import DetailRow from '../common/DetailRow'
import { formatTimeForDisplay } from '../../utils/time'
import type { InvitationDetail } from '../../types/invitation'

interface InvitationDetailCardProps {
  invitation: InvitationDetail
}

function InvitationDetailCard({ invitation }: InvitationDetailCardProps) {
  return (
    <dl className="max-w-lg divide-y divide-slate-100 rounded-lg border border-slate-200 p-4 text-sm dark:divide-slate-800 dark:border-slate-700">
      <DetailRow label="Visitor" value={invitation.visitorName} />
      <DetailRow label="Visitor email" value={invitation.visitorEmail} />
      <DetailRow label="Visitor phone" value={invitation.visitorPhone ?? '—'} />
      <DetailRow label="Visit date" value={invitation.visitDate} />
      <DetailRow
        label="Time"
        value={`${formatTimeForDisplay(invitation.visitTimeFrom)} – ${formatTimeForDisplay(invitation.visitTimeTo)}`}
      />
      <DetailRow label="Purpose" value={invitation.purpose} />
      <DetailRow label="Status" value={<StatusBadge status={invitation.status} />} />
      <DetailRow label="Created by (employee ID)" value={invitation.createdBy} />
      <DetailRow label="Host (employee ID)" value={invitation.hostId ?? '—'} />
      <DetailRow label="Receiver (employee ID)" value={invitation.receiverId ?? '—'} />
      <DetailRow label="Active" value={invitation.isActive ? 'Yes' : 'No'} />
    </dl>
  )
}

export default InvitationDetailCard
