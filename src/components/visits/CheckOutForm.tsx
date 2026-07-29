import { useState, type FormEvent } from 'react'
import Modal from '../common/Modal'
import ErrorBanner from '../common/ErrorBanner'
import { checkOutVisitor } from '../../api/visits'
import { isValidOtp } from '../../utils/validation'
import type { AppError } from '../../types/api'
import type { TodayVisitRow, CheckOutResult } from '../../types/visit'

interface CheckOutFormProps {
  visit: TodayVisitRow
  onClose: () => void
  onSuccess: (result: CheckOutResult) => void
}

function CheckOutForm({ visit, onClose, onSuccess }: CheckOutFormProps) {
  const [checkoutOtp, setCheckoutOtp] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState<AppError | null>(null)

  async function handleSubmit(event: FormEvent) {
    event.preventDefault()
    setError(null)

    if (!isValidOtp(checkoutOtp)) {
      setError({ status: 0, message: 'Checkout OTP must be 6 digits.' })
      return
    }

    setSubmitting(true)
    try {
      const result = await checkOutVisitor({
        invitation_id: visit.invitationId,
        checkout_otp: checkoutOtp,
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
    <Modal title={`Check out — ${visit.visitorName}`} onClose={onClose}>
      <form onSubmit={handleSubmit} className="space-y-3">
        <label className="block text-sm">
          <span className="mb-1 block font-medium text-slate-700 dark:text-slate-200">
            Checkout OTP (emailed to the visitor at check-in)
          </span>
          <input
            type="text"
            inputMode="numeric"
            maxLength={6}
            required
            value={checkoutOtp}
            onChange={(event) => setCheckoutOtp(event.target.value.replace(/\D/g, ''))}
            className="w-full rounded-md border border-slate-300 p-2 font-mono tracking-widest dark:border-slate-600 dark:bg-slate-900"
            placeholder="654321"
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
            {submitting ? 'Checking out…' : 'Check out'}
          </button>
        </div>
      </form>
    </Modal>
  )
}

export default CheckOutForm
