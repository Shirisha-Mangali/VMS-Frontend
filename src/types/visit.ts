import type { InvitationStatus } from './invitation'

// Row shape shared by GET /api/visits/today and GET /api/visits/my/today.
export interface TodayVisitRow {
  invitationId: string
  visitorName: string
  visitorEmail: string
  visitTimeFrom: string
  visitTimeTo: string
  purpose: string
  status: InvitationStatus
}

// GET /api/visits (ADMIN only) — excludes pure-INVITED rows.
export interface AllVisitRow {
  invitationId: string
  visitorName: string
  checkinTime: string | null
  checkoutTime: string | null
  status: InvitationStatus
}

export interface CheckInPayload {
  invitation_id: string
  otp: string
}

export interface CheckInResult {
  invitationId: string
  checkoutOtpSent: boolean
}

export interface CheckOutPayload {
  invitation_id: string
  checkout_otp: string
}

export interface CheckOutResult {
  message: string
  invitationId: string
}
