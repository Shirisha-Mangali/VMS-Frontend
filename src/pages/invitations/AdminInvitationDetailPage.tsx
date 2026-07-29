import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { getInvitationById } from '../../api/invitations'
import LoadingSpinner from '../../components/common/LoadingSpinner'
import ErrorBanner from '../../components/common/ErrorBanner'
import InvitationDetailCard from '../../components/invitations/InvitationDetailCard'
import type { AppError } from '../../types/api'
import type { InvitationDetail } from '../../types/invitation'

function AdminInvitationDetailPage() {
  const { invitationId } = useParams<{ invitationId: string }>()
  const [invitation, setInvitation] = useState<InvitationDetail | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<AppError | null>(null)

  useEffect(() => {
    if (!invitationId) return
    let cancelled = false
    setLoading(true)
    setError(null)

    getInvitationById(invitationId)
      .then((data) => {
        if (!cancelled) setInvitation(data)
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
  }, [invitationId])

  return (
    <div className="space-y-4">
      <h1 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
        Invitation Detail
      </h1>
      {loading && <LoadingSpinner label="Loading invitation…" />}
      {!loading && error && <ErrorBanner error={error} />}
      {!loading && !error && invitation && <InvitationDetailCard invitation={invitation} />}
    </div>
  )
}

export default AdminInvitationDetailPage
