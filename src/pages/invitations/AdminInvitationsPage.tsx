import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { getAllInvitations } from '../../api/invitations'
import { usePagination } from '../../hooks/usePagination'
import LoadingSpinner from '../../components/common/LoadingSpinner'
import ErrorBanner from '../../components/common/ErrorBanner'
import Pagination from '../../components/common/Pagination'
import InvitationsTable from '../../components/invitations/InvitationsTable'
import { ROUTES } from '../../routes/routePaths'
import type { AppError, Pagination as PaginationMeta } from '../../types/api'
import type { InvitationSummary } from '../../types/invitation'

function AdminInvitationsPage() {
  const { page, limit, setPage } = usePagination()
  const navigate = useNavigate()

  const [invitations, setInvitations] = useState<InvitationSummary[]>([])
  const [pagination, setPagination] = useState<PaginationMeta | undefined>(undefined)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<AppError | null>(null)

  useEffect(() => {
    let cancelled = false
    setLoading(true)
    setError(null)

    getAllInvitations(page, limit)
      .then((result) => {
        if (cancelled) return
        setInvitations(result.data)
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
      <h1 className="text-lg font-semibold text-slate-900 dark:text-slate-100">All Invitations</h1>

      {loading && <LoadingSpinner label="Loading invitations…" />}
      {!loading && error && <ErrorBanner error={error} />}
      {!loading && !error && (
        <>
          <InvitationsTable
            invitations={invitations}
            showCreatedBy
            onRowClick={(invitation) =>
              navigate(ROUTES.ADMIN.invitationDetail(invitation.invitationId))
            }
          />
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

export default AdminInvitationsPage
