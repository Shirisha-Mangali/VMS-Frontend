import { useCallback, useEffect, useState } from 'react'
import { getMyInvitations } from '../../api/invitations'
import { usePagination } from '../../hooks/usePagination'
import LoadingSpinner from '../../components/common/LoadingSpinner'
import ErrorBanner from '../../components/common/ErrorBanner'
import Pagination from '../../components/common/Pagination'
import InvitationsTable from '../../components/invitations/InvitationsTable'
import RescheduleInvitationForm from '../../components/invitations/RescheduleInvitationForm'
import UpdateInvitationForm from '../../components/invitations/UpdateInvitationForm'
import CancelInvitationButton from '../../components/invitations/CancelInvitationButton'
import type { AppError, Pagination as PaginationMeta } from '../../types/api'
import type { InvitationSummary } from '../../types/invitation'

function MyInvitationsPage() {
  const { page, limit, setPage } = usePagination()
  const [invitations, setInvitations] = useState<InvitationSummary[]>([])
  const [pagination, setPagination] = useState<PaginationMeta | undefined>(undefined)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<AppError | null>(null)
  const [reloadToken, setReloadToken] = useState(0)

  const [rescheduleTarget, setRescheduleTarget] = useState<InvitationSummary | null>(null)
  const [editTarget, setEditTarget] = useState<InvitationSummary | null>(null)
  const [cancelTarget, setCancelTarget] = useState<InvitationSummary | null>(null)

  const reload = useCallback(() => setReloadToken((t) => t + 1), [])

  useEffect(() => {
    let cancelled = false
    setLoading(true)
    setError(null)

    getMyInvitations(page, limit)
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
  }, [page, limit, reloadToken])

  return (
    <div className="space-y-4">
      <h1 className="text-lg font-semibold text-slate-900 dark:text-slate-100">My Invitations</h1>

      {loading && <LoadingSpinner label="Loading your invitations…" />}
      {!loading && error && <ErrorBanner error={error} />}

      {!loading && !error && (
        <>
          <InvitationsTable
            invitations={invitations}
            onReschedule={setRescheduleTarget}
            onEdit={setEditTarget}
            onCancel={setCancelTarget}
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

      {rescheduleTarget && (
        <RescheduleInvitationForm
          invitation={rescheduleTarget}
          onClose={() => setRescheduleTarget(null)}
          onSuccess={reload}
        />
      )}
      {editTarget && (
        <UpdateInvitationForm
          invitation={editTarget}
          onClose={() => setEditTarget(null)}
          onSuccess={reload}
        />
      )}
      {cancelTarget && (
        <CancelInvitationButton
          invitation={cancelTarget}
          onClose={() => setCancelTarget(null)}
          onSuccess={reload}
        />
      )}
    </div>
  )
}

export default MyInvitationsPage
