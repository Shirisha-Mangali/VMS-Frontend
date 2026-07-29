import { useState, type FormEvent } from 'react'
import Modal from '../common/Modal'
import ErrorBanner from '../common/ErrorBanner'
import { updateInvitation } from '../../api/invitations'
import type { AppError } from '../../types/api'
import type {
  InvitationSummary,
  UpdateInvitationResult,
  UpdateInvitationPayload,
} from '../../types/invitation'

interface UpdateInvitationFormProps {
  invitation: InvitationSummary
  onClose: () => void
  onSuccess: (result: UpdateInvitationResult) => void
}

// The list endpoints this form is fed from (GET /api/invitations/my) don't
// return purpose/host/receiver/category/no_of_people, and there's no
// non-admin "get full detail" endpoint to prefill them from. So every field
// here is optional and blank by default — the update endpoint only requires
// the fields you actually want to change, matching its partial-update contract.
function UpdateInvitationForm({ invitation, onClose, onSuccess }: UpdateInvitationFormProps) {
  const [purpose, setPurpose] = useState('')
  const [visitCategoryId, setVisitCategoryId] = useState('')
  const [hostId, setHostId] = useState('')
  const [receiverId, setReceiverId] = useState('')
  const [noOfPeople, setNoOfPeople] = useState('')
  const [visitorName, setVisitorName] = useState('')
  const [visitorEmail, setVisitorEmail] = useState('')

  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState<AppError | null>(null)

  async function handleSubmit(event: FormEvent) {
    event.preventDefault()
    setError(null)

    const payload: UpdateInvitationPayload = {}
    if (purpose.trim()) payload.purpose = purpose.trim()
    if (visitCategoryId.trim()) payload.visit_category_id = visitCategoryId.trim()
    if (hostId.trim()) payload.host_id = Number(hostId)
    if (receiverId.trim()) payload.receiver_id = Number(receiverId)
    if (noOfPeople.trim()) payload.no_of_people = Number(noOfPeople)
    if (visitorName.trim()) payload.visitor_name = visitorName.trim()
    if (visitorEmail.trim()) payload.visitor_email = visitorEmail.trim()

    if (Object.keys(payload).length === 0) {
      setError({ status: 0, message: 'Enter at least one field to change.' })
      return
    }

    setSubmitting(true)
    try {
      const result = await updateInvitation(invitation.invitationId, payload)
      onSuccess(result)
      onClose()
    } catch (err) {
      setError(err as AppError)
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <Modal title={`Edit — ${invitation.visitorName}`} onClose={onClose}>
      <form onSubmit={handleSubmit} className="space-y-3">
        <p className="text-xs text-slate-400">Leave any field blank to keep its current value.</p>

        <label className="block text-sm">
          <span className="mb-1 block font-medium text-slate-700 dark:text-slate-200">Purpose</span>
          <input
            type="text"
            value={purpose}
            onChange={(event) => setPurpose(event.target.value)}
            className="w-full rounded-md border border-slate-300 p-2 dark:border-slate-600 dark:bg-slate-900"
          />
        </label>

        <label className="block text-sm">
          <span className="mb-1 block font-medium text-slate-700 dark:text-slate-200">
            Visit category ID (UUID)
          </span>
          <input
            type="text"
            value={visitCategoryId}
            onChange={(event) => setVisitCategoryId(event.target.value)}
            className="w-full rounded-md border border-slate-300 p-2 font-mono text-xs dark:border-slate-600 dark:bg-slate-900"
          />
        </label>

        <div className="grid grid-cols-2 gap-3">
          <label className="block text-sm">
            <span className="mb-1 block font-medium text-slate-700 dark:text-slate-200">
              Host employee ID
            </span>
            <input
              type="number"
              value={hostId}
              onChange={(event) => setHostId(event.target.value)}
              className="w-full rounded-md border border-slate-300 p-2 dark:border-slate-600 dark:bg-slate-900"
            />
          </label>
          <label className="block text-sm">
            <span className="mb-1 block font-medium text-slate-700 dark:text-slate-200">
              Receiver employee ID
            </span>
            <input
              type="number"
              value={receiverId}
              onChange={(event) => setReceiverId(event.target.value)}
              className="w-full rounded-md border border-slate-300 p-2 dark:border-slate-600 dark:bg-slate-900"
            />
          </label>
        </div>

        <label className="block text-sm">
          <span className="mb-1 block font-medium text-slate-700 dark:text-slate-200">
            Number of people
          </span>
          <input
            type="number"
            min={1}
            value={noOfPeople}
            onChange={(event) => setNoOfPeople(event.target.value)}
            className="w-full rounded-md border border-slate-300 p-2 dark:border-slate-600 dark:bg-slate-900"
          />
        </label>

        <div className="grid grid-cols-2 gap-3">
          <label className="block text-sm">
            <span className="mb-1 block font-medium text-slate-700 dark:text-slate-200">
              Visitor name
            </span>
            <input
              type="text"
              value={visitorName}
              onChange={(event) => setVisitorName(event.target.value)}
              className="w-full rounded-md border border-slate-300 p-2 dark:border-slate-600 dark:bg-slate-900"
            />
          </label>
          <label className="block text-sm">
            <span className="mb-1 block font-medium text-slate-700 dark:text-slate-200">
              Visitor email
            </span>
            <input
              type="email"
              value={visitorEmail}
              onChange={(event) => setVisitorEmail(event.target.value)}
              className="w-full rounded-md border border-slate-300 p-2 dark:border-slate-600 dark:bg-slate-900"
            />
          </label>
        </div>

        {error && <ErrorBanner error={error} />}

        <div className="flex justify-end gap-2 pt-2">
          <button
            type="button"
            onClick={onClose}
            disabled={submitting}
            className="rounded-md border border-slate-300 px-3 py-1.5 text-sm disabled:opacity-50"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={submitting}
            className="rounded-md bg-slate-900 px-3 py-1.5 text-sm font-medium text-white hover:bg-slate-700 disabled:opacity-50 dark:bg-slate-100 dark:text-slate-900"
          >
            {submitting ? 'Saving…' : 'Save'}
          </button>
        </div>
      </form>
    </Modal>
  )
}

export default UpdateInvitationForm
