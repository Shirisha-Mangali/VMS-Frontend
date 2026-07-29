import { apiClient } from './client'
import type { ApiSuccess, ApiListSuccess, Pagination } from '../types/api'
import type {
  InvitationSummary,
  InvitationDetail,
  CreateInvitationPayload,
  CreateInvitationResult,
  ReschedulePayload,
  RescheduleResult,
  UpdateInvitationPayload,
  UpdateInvitationResult,
  CancelInvitationResult,
} from '../types/invitation'

export interface PaginatedResult<T> {
  data: T[]
  pagination?: Pagination
}

// POST /api/invitations/ — any authenticated employee.
export async function createInvitation(
  payload: CreateInvitationPayload,
): Promise<CreateInvitationResult> {
  const { data } = await apiClient.post<ApiSuccess<CreateInvitationResult>>(
    '/api/invitations/',
    payload,
  )
  return data.data
}

// PUT /api/invitations/:invitationId/reschedule — creator/host/receiver or ADMIN.
export async function rescheduleInvitation(
  invitationId: string,
  payload: ReschedulePayload,
): Promise<RescheduleResult> {
  const { data } = await apiClient.put<ApiSuccess<RescheduleResult>>(
    `/api/invitations/${invitationId}/reschedule`,
    payload,
  )
  return data.data
}

// PUT /api/invitations/:invitationId — creator/host/receiver or ADMIN.
export async function updateInvitation(
  invitationId: string,
  payload: UpdateInvitationPayload,
): Promise<UpdateInvitationResult> {
  const { data } = await apiClient.put<ApiSuccess<UpdateInvitationResult>>(
    `/api/invitations/${invitationId}`,
    payload,
  )
  return data.data
}

// DELETE /api/invitations/:invitationId — creator/host/receiver or ADMIN. Soft-cancel.
export async function cancelInvitation(invitationId: string): Promise<CancelInvitationResult> {
  const { data } = await apiClient.delete<ApiSuccess<CancelInvitationResult>>(
    `/api/invitations/${invitationId}`,
  )
  return data.data
}

// GET /api/invitations/my?page&limit — invitations created by the current employee.
export async function getMyInvitations(
  page: number,
  limit: number,
): Promise<PaginatedResult<InvitationSummary>> {
  const { data } = await apiClient.get<ApiListSuccess<InvitationSummary>>('/api/invitations/my', {
    params: { page, limit },
  })
  return { data: data.data, pagination: data.pagination }
}

// GET /api/invitations/:invitationId — ADMIN only.
export async function getInvitationById(invitationId: string): Promise<InvitationDetail> {
  const { data } = await apiClient.get<ApiSuccess<InvitationDetail>>(
    `/api/invitations/${invitationId}`,
  )
  return data.data
}

// GET /api/invitations?page&limit — ADMIN only.
export async function getAllInvitations(
  page: number,
  limit: number,
): Promise<PaginatedResult<InvitationSummary>> {
  const { data } = await apiClient.get<ApiListSuccess<InvitationSummary>>('/api/invitations', {
    params: { page, limit },
  })
  return { data: data.data, pagination: data.pagination }
}
