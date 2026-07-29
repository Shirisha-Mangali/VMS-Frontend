import { apiClient } from './client'
import type { ApiListSuccess, Pagination, ApiSuccess } from '../types/api'
import type {
  TodayVisitRow,
  AllVisitRow,
  CheckInPayload,
  CheckInResult,
  CheckOutPayload,
  CheckOutResult,
} from '../types/visit'

export interface PaginatedResult<T> {
  data: T[]
  pagination?: Pagination
}

// GET /api/visits?page&limit — ADMIN only. Excludes pure-INVITED rows.
export async function getAllVisits(
  page: number,
  limit: number,
): Promise<PaginatedResult<AllVisitRow>> {
  const { data } = await apiClient.get<ApiListSuccess<AllVisitRow>>('/api/visits', {
    params: { page, limit },
  })
  return { data: data.data, pagination: data.pagination }
}

// GET /api/visits/today — FRONT_DESK or ADMIN. No pagination.
export async function getTodayVisits(): Promise<TodayVisitRow[]> {
  const { data } = await apiClient.get<ApiListSuccess<TodayVisitRow>>('/api/visits/today')
  return data.data
}

// GET /api/visits/my/today — any authenticated employee. No pagination.
export async function getMyTodayVisits(): Promise<TodayVisitRow[]> {
  const { data } = await apiClient.get<ApiListSuccess<TodayVisitRow>>('/api/visits/my/today')
  return data.data
}

// POST /api/visits/checkin — FRONT_DESK or ADMIN.
export async function checkInVisitor(payload: CheckInPayload): Promise<CheckInResult> {
  const { data } = await apiClient.post<ApiSuccess<CheckInResult>>('/api/visits/checkin', payload)
  return data.data
}

// POST /api/visits/checkout — FRONT_DESK or ADMIN.
export async function checkOutVisitor(payload: CheckOutPayload): Promise<CheckOutResult> {
  const { data } = await apiClient.post<ApiSuccess<CheckOutResult>>('/api/visits/checkout', payload)
  return data.data
}
