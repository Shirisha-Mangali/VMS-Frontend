import { useEffect, useState } from 'react'
import { getAllVisits } from '../../api/visits'
import { usePagination } from '../../hooks/usePagination'
import LoadingSpinner from '../../components/common/LoadingSpinner'
import ErrorBanner from '../../components/common/ErrorBanner'
import Pagination from '../../components/common/Pagination'
import AllVisitsTable from '../../components/visits/AllVisitsTable'
import type { AppError, Pagination as PaginationMeta } from '../../types/api'
import type { AllVisitRow } from '../../types/visit'

function AdminVisitsPage() {
  const { page, limit, setPage } = usePagination()
  const [visits, setVisits] = useState<AllVisitRow[]>([])
  const [pagination, setPagination] = useState<PaginationMeta | undefined>(undefined)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<AppError | null>(null)

  useEffect(() => {
    let cancelled = false
    setLoading(true)
    setError(null)

    getAllVisits(page, limit)
      .then((result) => {
        if (cancelled) return
        setVisits(result.data)
        setPagination(result.pagination)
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
  }, [page, limit])

  return (
    <div className="space-y-4">
      <h1 className="text-lg font-semibold text-slate-900 dark:text-slate-100">All Visits</h1>

      {loading && <LoadingSpinner label="Loading visits…" />}
      {!loading && error && <ErrorBanner error={error} />}
      {!loading && !error && (
        <>
          <AllVisitsTable visits={visits} />
          {pagination && (
            <Pagination
              page={pagination.page}
              limit={pagination.limit}
              total={pagination.total}
              onPageChange={setPage}
            />
          )}
        </>
      )}
    </div>
  )
}

export default AdminVisitsPage
