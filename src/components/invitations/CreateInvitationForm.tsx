import { useState, type FormEvent } from 'react'
import { createInvitation } from '../../api/invitations'
import { to12HourString } from '../../utils/time'
import { isDateNotInPast, isTimeToAfterTimeFrom, isFutureTimeIfToday } from '../../utils/validation'
import ErrorBanner from '../common/ErrorBanner'
import type { AppError } from '../../types/api'
import type { CreateInvitationResult } from '../../types/invitation'

interface CreateInvitationFormProps {
  onCreated: (result: CreateInvitationResult) => void
}

function CreateInvitationForm({ onCreated }: CreateInvitationFormProps) {
  const [visitorName, setVisitorName] = useState('')
  const [visitorEmail, setVisitorEmail] = useState('')
  const [hostId, setHostId] = useState('')
  const [receiverId, setReceiverId] = useState('')
  const [visitDate, setVisitDate] = useState('')
  const [timeFrom, setTimeFrom] = useState('')
  const [timeTo, setTimeTo] = useState('')
  const [purpose, setPurpose] = useState('')
  const [visitCategoryId, setVisitCategoryId] = useState('')
  const [noOfPeople, setNoOfPeople] = useState('')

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
      const result = await createInvitation({
        visitor_name: visitorName,
        visitor_email: visitorEmail,
        host_id: hostId ? Number(hostId) : undefined,
        receiver_id: receiverId ? Number(receiverId) : undefined,
        visit_date: visitDate,
        visit_time_from: from12h,
        visit_time_to: to12h,
        purpose,
        visit_category_id: visitCategoryId,
        no_of_people: noOfPeople ? Number(noOfPeople) : undefined,
      })
      onCreated(result)
    } catch (err) {
      setError(err as AppError)
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="max-w-xl space-y-4">
      <div className="grid grid-cols-2 gap-4">
        <label className="col-span-2 block text-sm sm:col-span-1">
          <span className="mb-1 block font-medium text-slate-700 dark:text-slate-200">
            Visitor name
          </span>
          <input
            type="text"
            required
            value={visitorName}
            onChange={(event) => setVisitorName(event.target.value)}
            className="w-full rounded-md border border-slate-300 p-2 dark:border-slate-600 dark:bg-slate-900"
          />
        </label>
        <label className="col-span-2 block text-sm sm:col-span-1">
          <span className="mb-1 block font-medium text-slate-700 dark:text-slate-200">
            Visitor email
          </span>
          <input
            type="email"
            required
            value={visitorEmail}
            onChange={(event) => setVisitorEmail(event.target.value)}
            className="w-full rounded-md border border-slate-300 p-2 dark:border-slate-600 dark:bg-slate-900"
          />
        </label>

        <label className="block text-sm">
          <span className="mb-1 block font-medium text-slate-700 dark:text-slate-200">
            Host employee ID <span className="font-normal text-slate-400">(optional)</span>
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
            Receiver employee ID <span className="font-normal text-slate-400">(optional)</span>
          </span>
          <input
            type="number"
            value={receiverId}
            onChange={(event) => setReceiverId(event.target.value)}
            className="w-full rounded-md border border-slate-300 p-2 dark:border-slate-600 dark:bg-slate-900"
          />
        </label>
        <p className="col-span-2 -mt-2 text-xs text-slate-400">
          There is no employee directory in this backend yet, so host/receiver must be entered by
          numeric employee ID.
        </p>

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
        <label className="block text-sm">
          <span className="mb-1 block font-medium text-slate-700 dark:text-slate-200">
            Number of people <span className="font-normal text-slate-400">(optional)</span>
          </span>
          <input
            type="number"
            min={1}
            value={noOfPeople}
            onChange={(event) => setNoOfPeople(event.target.value)}
            className="w-full rounded-md border border-slate-300 p-2 dark:border-slate-600 dark:bg-slate-900"
          />
        </label>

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

        <label className="col-span-2 block text-sm">
          <span className="mb-1 block font-medium text-slate-700 dark:text-slate-200">
            Visit category ID (UUID)
          </span>
          <input
            type="text"
            required
            value={visitCategoryId}
            onChange={(event) => setVisitCategoryId(event.target.value)}
            placeholder="00000000-0000-0000-0000-000000000000"
            className="w-full rounded-md border border-slate-300 p-2 font-mono text-xs dark:border-slate-600 dark:bg-slate-900"
          />
          <span className="mt-1 block text-xs text-slate-400">
            No listing endpoint exists for visit categories yet. Known seeded categories: Client
            Meeting, Interview, Vendor Visit — ask an admin for the exact UUID.
          </span>
        </label>

        <label className="col-span-2 block text-sm">
          <span className="mb-1 block font-medium text-slate-700 dark:text-slate-200">Purpose</span>
          <textarea
            required
            rows={3}
            value={purpose}
            onChange={(event) => setPurpose(event.target.value)}
            className="w-full rounded-md border border-slate-300 p-2 dark:border-slate-600 dark:bg-slate-900"
          />
        </label>
      </div>

      {error && <ErrorBanner error={error} />}

      <button
        type="submit"
        disabled={submitting}
        className="rounded-md bg-slate-900 px-4 py-2 text-sm font-medium text-white hover:bg-slate-700 disabled:opacity-50 dark:bg-slate-100 dark:text-slate-900"
      >
        {submitting ? 'Creating…' : 'Create invitation'}
      </button>
    </form>
  )
}

export default CreateInvitationForm
