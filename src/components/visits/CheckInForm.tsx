import { useState, type FormEvent } from 'react'
import Modal from '../common/Modal'
import ErrorBanner from '../common/ErrorBanner'
import { checkInVisitor } from '../../api/visits'
import { isValidOtp } from '../../utils/validation'
import type { AppError } from '../../types/api'
import type { TodayVisitRow, CheckInResult } from '../../types/visit'

interface CheckInFormProps {
  visit: TodayVisitRow
  onClose: () => void
  onSuccess: (result: CheckInResult) => void
}

function CheckInForm({ visit, onClose, onSuccess }: CheckInFormProps) {
  const [otp, setOtp] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState<AppError | null>(null)

  async function handleSubmit(event: FormEvent) {
    event.preventDefault()
    setError(null)

    if (!isValidOtp(otp)) {
      setError({ status: 0, message: 'OTP must be 6 digits.' })
      return
    }

    setSubmitting(true)
    try {
      const result = await checkInVisitor({ invitation_id: visit.invitationId, otp })
      onSuccess(result)
      onClose()
    } catch (err) {
      setError(err as AppError)
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <Modal title={`Check in — ${visit.visitorName}`} onClose={onClose}>
      <form onSubmit={handleSubmit} className="space-y-3">
        <label className="block text-sm">
          <span className="mb-1 block font-medium text-slate-700 dark:text-slate-200">
            Entry OTP (from the visitor's invitation email)
          </span>
          <input
            type="text"
            inputMode="numeric"
            maxLength={6}
            required
            value={otp}
            onChange={(event) => setOtp(event.target.value.replace(/\D/g, ''))}
            className="w-full rounded-md border border-slate-300 p-2 font-mono tracking-widest dark:border-slate-600 dark:bg-slate-900"
            placeholder="123456"
          />
        </label>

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
            {submitting ? 'Checking in…' : 'Check in'}
          </button>
        </div>
      </form>
    </Modal>
  )
}

export default CheckInForm
