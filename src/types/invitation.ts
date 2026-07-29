export type InvitationStatus =
  'INVITED' | 'CHECKED_IN' | 'CHECKED_OUT' | 'CANCELLED' | 'NOT_VISITED'

// Row shape shared by GET /api/invitations/my and GET /api/invitations (admin).
// `createdBy` is only present on the admin "all invitations" list.
export interface InvitationSummary {
  invitationId: string
  visitorName: string
  visitorEmail: string
  visitDate: string
  visitTimeFrom: string
  visitTimeTo: string
  status: InvitationStatus
  createdAt: string
  createdBy?: number
}

// GET /api/invitations/:invitationId (ADMIN only).
export interface InvitationDetail {
  id: string
  visitDate: string
  visitTimeFrom: string
  visitTimeTo: string
  purpose: string
  status: InvitationStatus
  createdBy: number
  hostId: number | null
  receiverId: number | null
  isActive: boolean
  visitorName: string
  visitorEmail: string
  visitorPhone: string | null
}

export interface CreateInvitationPayload {
  visitor_name: string
  visitor_email: string
  host_id?: number
  receiver_id?: number
  visit_date: string
  visit_time_from: string
  visit_time_to: string
  purpose: string
  visit_category_id: string
  no_of_people?: number
}

export interface InvitationNotifications {
  visitor: string | null
  host: string | null
  receiver: string | null
  frontDesk: string | null
}

export interface CreateInvitationResult {
  invitationId: string
  status: InvitationStatus
  emailQueued: boolean
  emailIds: string[]
  notifications: InvitationNotifications
}

export interface ReschedulePayload {
  visit_date: string
  visit_time_from: string
  visit_time_to: string
}

export interface RescheduleResult {
  invitationId: string
  status: InvitationStatus
  emailQueued: boolean
  notifiedEmails: string[]
}

// All fields optional; visit date/time cannot be changed here (use reschedule).
export interface UpdateInvitationPayload {
  purpose?: string
  visit_category_id?: string
  host_id?: number
  receiver_id?: number
  no_of_people?: number
  visitor_name?: string
  visitor_email?: string
}

export interface UpdateInvitationResult {
  invitationId: string
  notifiedEmails: string[]
  emailQueued: boolean
}

export interface CancelInvitationResult {
  invitationId: string
  notifiedEmails: string[]
  emailQueued: boolean
}
