import { useCallback, useEffect, useState } from 'react'
import { getTodayVisits } from '../../api/visits'
import LoadingSpinner from '../../components/common/LoadingSpinner'
import ErrorBanner from '../../components/common/ErrorBanner'
import TodayVisitsTable from '../../components/visits/TodayVisitsTable'
import CheckInForm from '../../components/visits/CheckInForm'
import CheckOutForm from '../../components/visits/CheckOutForm'
import type { AppError } from '../../types/api'
import type { TodayVisitRow } from '../../types/visit'

function FrontDeskTodayPage() {
  const [visits, setVisits] = useState<TodayVisitRow[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<AppError | null>(null)
  const [reloadToken, setReloadToken] = useState(0)

  const [checkInTarget, setCheckInTarget] = useState<TodayVisitRow | null>(null)
  const [checkOutTarget, setCheckOutTarget] = useState<TodayVisitRow | null>(null)

  const reload = useCallback(() => setReloadToken((t) => t + 1), [])

  useEffect(() => {
    let cancelled = false
    setLoading(true)
    setError(null)

    getTodayVisits()
      .then((data) => {
        if (!cancelled) setVisits(data)
      })
      .catch((err: AppError) => {
        if (!cancelled) setError(err)
      })
      .finally(() => {
        if (!cancelled) setLoading(false)
      })

    return () => {
      cancelled = true
    }
  }, [reloadToken])

  return (
    <div className="space-y-4">
      <h1 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
        Front Desk — Today's Visits
      </h1>

      {loading && <LoadingSpinner label="Loading today's visits…" />}
      {!loading && error && <ErrorBanner error={error} />}
      {!loading && !error && (
        <TodayVisitsTable
          visits={visits}
          onCheckIn={setCheckInTarget}
          onCheckOut={setCheckOutTarget}
        />
      )}

      {checkInTarget && (
        <CheckInForm
          visit={checkInTarget}
          onClose={() => setCheckInTarget(null)}
          onSuccess={reload}
        />
      )}
      {checkOutTarget && (
        <CheckOutForm
          visit={checkOutTarget}
          onClose={() => setCheckOutTarget(null)}
          onSuccess={reload}
        />
      )}
    </div>
  )
}

export default FrontDeskTodayPage
