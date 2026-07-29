import { useState, type FormEvent } from 'react'
import Modal from '../common/Modal'
import ErrorBanner from '../common/ErrorBanner'
import { rescheduleInvitation } from '../../api/invitations'
import { to12HourString, to24HourInputValue } from '../../utils/time'
import { isDateNotInPast, isTimeToAfterTimeFrom, isFutureTimeIfToday } from '../../utils/validation'
import type { AppError } from '../../types/api'
import type { InvitationSummary, RescheduleResult } from '../../types/invitation'

interface RescheduleInvitationFormProps {
  invitation: InvitationSummary
  onClose: () => void
  onSuccess: (result: RescheduleResult) => void
}

function RescheduleInvitationForm({
  invitation,
  onClose,
  onSuccess,
}: RescheduleInvitationFormProps) {
  const [visitDate, setVisitDate] = useState(invitation.visitDate)
  const [timeFrom, setTimeFrom] = useState(to24HourInputValue(invitation.visitTimeFrom))
  const [timeTo, setTimeTo] = useState(to24HourInputValue(invitation.visitTimeTo))
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState<AppError | null>(null)

  async function handleSubmit(event: FormEvent) {
    event.preventDefault()
    setError(null)

    const from12h = to12HourString(timeFrom)
    const to12h = to12HourString(timeTo)

    if (!isDateNotInPast(visitDate)) {
      setError({ status: 0, message: 'Visit date cannot be in the past.' })
      return
    }
    if (!isTimeToAfterTimeFrom(from12h, to12h)) {
      setError({ status: 0, message: 'End time must be after the start time.' })
      return
    }
    if (!isFutureTimeIfToday(visitDate, from12h)) {
      setError({ status: 0, message: 'For a visit today, the start time must be in the future.' })
      return
    }

    setSubmitting(true)
    try {
      const result = await rescheduleInvitation(invitation.invitationId, {
        visit_date: visitDate,
        visit_time_from: from12h,
        visit_time_to: to12h,
      })
      onSuccess(result)
      onClose()
    } catch (err) {
      setError(err as AppError)
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <Modal title={`Reschedule — ${invitation.visitorName}`} onClose={onClose}>
      <form onSubmit={handleSubmit} className="space-y-3">
        <label className="block text-sm">
          <span className="mb-1 block font-medium text-slate-700 dark:text-slate-200">
            Visit date
          </span>
          <input
            type="date"
            required
            value={visitDate}
            onChange={(event) => setVisitDate(event.target.value)}
            className="w-full rounded-md border border-slate-300 p-2 dark:border-slate-600 dark:bg-slate-900"
          />
        </label>
        <div className="grid grid-cols-2 gap-3">
          <label className="block text-sm">
            <span className="mb-1 block font-medium text-slate-700 dark:text-slate-200">
              Start time
            </span>
            <input
              type="time"
              required
              value={timeFrom}
              onChange={(event) => setTimeFrom(event.target.value)}
              className="w-full rounded-md border border-slate-300 p-2 dark:border-slate-600 dark:bg-slate-900"
            />
          </label>
          <label className="block text-sm">
            <span className="mb-1 block font-medium text-slate-700 dark:text-slate-200">
              End time
            </span>
            <input
              type="time"
              required
              value={timeTo}
              onChange={(event) => setTimeTo(event.target.value)}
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

export default RescheduleInvitationForm
