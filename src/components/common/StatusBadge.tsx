export type InvitationStatus =
  'INVITED' | 'CHECKED_IN' | 'CHECKED_OUT' | 'CANCELLED' | 'NOT_VISITED'

const STYLES: Record<InvitationStatus, string> = {
  INVITED: 'bg-blue-50 text-blue-700 ring-1 ring-inset ring-blue-200',
  CHECKED_IN: 'bg-emerald-50 text-emerald-700 ring-1 ring-inset ring-emerald-200',
  CHECKED_OUT: 'bg-slate-100 text-slate-600 ring-1 ring-inset ring-slate-200',
  CANCELLED: 'bg-red-50 text-red-700 ring-1 ring-inset ring-red-200',
  NOT_VISITED: 'bg-amber-50 text-amber-700 ring-1 ring-inset ring-amber-200',
}

const LABELS: Record<InvitationStatus, string> = {
  INVITED: 'Invited',
  CHECKED_IN: 'Checked in',
  CHECKED_OUT: 'Checked out',
  CANCELLED: 'Cancelled',
  NOT_VISITED: 'Not visited',
}

interface StatusBadgeProps {
  status: string
}

function StatusBadge({ status }: StatusBadgeProps) {
  const known = status in STYLES
  const style = known
    ? STYLES[status as InvitationStatus]
    : 'bg-slate-100 text-slate-600 ring-1 ring-inset ring-slate-200'
  const label = known ? LABELS[status as InvitationStatus] : status

  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${style}`}
    >
      {label}
    </span>
  )
}

export default StatusBadge
