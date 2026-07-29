import { useEffect, useState } from 'react'
import { getMyTodayVisits } from '../../api/visits'
import LoadingSpinner from '../../components/common/LoadingSpinner'
import ErrorBanner from '../../components/common/ErrorBanner'
import TodayVisitsTable from '../../components/visits/TodayVisitsTable'
import type { AppError } from '../../types/api'
import type { TodayVisitRow } from '../../types/visit'

function MyTodayVisitsPage() {
  const [visits, setVisits] = useState<TodayVisitRow[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<AppError | null>(null)

  useEffect(() => {
    let cancelled = false
    setLoading(true)
    setError(null)

    getMyTodayVisits()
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
  }, [])

  return (
    <div className="space-y-4">
      <h1 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
        My Today's Visits
      </h1>
      <p className="text-sm text-slate-500">
        Visits scheduled today where you're the creator, host, or receiver.
      </p>

      {loading && <LoadingSpinner label="Loading today's visits…" />}
      {!loading && error && <ErrorBanner error={error} />}
      {!loading && !error && <TodayVisitsTable visits={visits} />}
    </div>
  )
}

export default MyTodayVisitsPage
