import ConfirmDialog from '../common/ConfirmDialog'
import { cancelInvitation } from '../../api/invitations'
import type { InvitationSummary, CancelInvitationResult } from '../../types/invitation'

interface CancelInvitationButtonProps {
  invitation: InvitationSummary
  onClose: () => void
  onSuccess: (result: CancelInvitationResult) => void
}

// Renders the confirm dialog for cancelling an invitation. The visible
// "Cancel" trigger lives in InvitationsTable's row actions; this component
// is mounted once a row's cancel action is clicked (see MyInvitationsPage).
function CancelInvitationButton({ invitation, onClose, onSuccess }: CancelInvitationButtonProps) {
  return (
    <ConfirmDialog
      title="Cancel invitation"
      message={`Cancel the invitation for ${invitation.visitorName}? The visitor, host, and receiver will be notified.`}
      confirmLabel="Cancel invitation"
      onClose={onClose}
      onConfirm={async () => {
        const result = await cancelInvitation(invitation.invitationId)
        onSuccess(result)
      }}
    />
  )
}

export default CancelInvitationButton
