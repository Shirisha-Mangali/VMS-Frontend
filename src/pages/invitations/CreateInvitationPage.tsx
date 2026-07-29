import { useState } from 'react'
import { Link } from 'react-router-dom'
import CreateInvitationForm from '../../components/invitations/CreateInvitationForm'
import { ROUTES } from '../../routes/routePaths'
import type { CreateInvitationResult } from '../../types/invitation'

function CreateInvitationPage() {
  const [created, setCreated] = useState<CreateInvitationResult | null>(null)

  if (created) {
    return (
      <div className="max-w-xl rounded-lg border border-emerald-200 bg-emerald-50 p-5 text-emerald-800">
        <h1 className="text-base font-semibold">Invitation created</h1>
        <p className="mt-1 text-sm">
          The visitor and any assigned host/receiver/front desk have been queued a notification
          email with the check-in OTP.
        </p>
        <div className="mt-4 flex gap-3 text-sm">
          <Link to={ROUTES.INVITATIONS.MY} className="font-medium underline">
            View my invitations
          </Link>
          <button type="button" className="font-medium underline" onClick={() => setCreated(null)}>
            Create another
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-4">
      <h1 className="text-lg font-semibold text-slate-900 dark:text-slate-100">New Invitation</h1>
      <CreateInvitationForm onCreated={setCreated} />
    </div>
  )
}

export default CreateInvitationPage
