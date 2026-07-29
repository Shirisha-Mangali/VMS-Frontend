import { apiClient } from './client'
import type { ApiSuccess, ApiListSuccess } from '../types/api'
import type {
  MyRolesData,
  MasterRole,
  RoleAssignmentRow,
  EmployeeRolesData,
  AssignRolesPayload,
  AssignRolesResult,
  DisableAllRolesPayload,
  DisableAllRolesResult,
  UpdateRolesPayload,
  UpdateRolesResult,
} from '../types/role'

// GET /api/roles/me — any authenticated employee.
export async function getMyRoles(): Promise<MyRolesData> {
  const { data } = await apiClient.get<ApiSuccess<MyRolesData>>('/api/roles/me')
  return data.data
}

// GET /api/roles/master — ADMIN only. Always source role ids from here,
// never hardcode ADMIN/FRONT_DESK uuids in the UI.
export async function getMasterRoles(): Promise<MasterRole[]> {
  const { data } = await apiClient.get<ApiListSuccess<MasterRole>>('/api/roles/master')
  return data.data
}

// GET /api/roles — ADMIN only. All active assignments system-wide.
export async function getAllRoleAssignments(): Promise<RoleAssignmentRow[]> {
  const { data } = await apiClient.get<ApiListSuccess<RoleAssignmentRow>>('/api/roles')
  return data.data
}

// GET /api/roles/employee/:employeeId — ADMIN only. Active + inactive history for one employee.
export async function getRolesByEmployee(employeeId: number): Promise<EmployeeRolesData> {
  const { data } = await apiClient.get<ApiSuccess<EmployeeRolesData>>(
    `/api/roles/employee/${employeeId}`,
  )
  return data.data
}

// POST /api/roles/assign — ADMIN only.
export async function assignRoles(payload: AssignRolesPayload): Promise<AssignRolesResult> {
  const { data } = await apiClient.post<ApiSuccess<AssignRolesResult>>('/api/roles/assign', payload)
  return data.data
}

// PATCH /api/roles/disable-all — ADMIN only.
export async function disableAllRoles(
  payload: DisableAllRolesPayload,
): Promise<DisableAllRolesResult> {
  const { data } = await apiClient.patch<ApiSuccess<DisableAllRolesResult>>(
    '/api/roles/disable-all',
    payload,
  )
  return data.data
}

// PUT /api/roles/update — ADMIN only.
export async function updateEmployeeRoles(payload: UpdateRolesPayload): Promise<UpdateRolesResult> {
  const { data } = await apiClient.put<ApiSuccess<UpdateRolesResult>>('/api/roles/update', payload)
  return data.data
}
