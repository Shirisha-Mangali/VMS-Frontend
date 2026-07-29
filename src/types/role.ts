export interface MyEmployeeProfile {
  employeeId: number
  name: string
  email: string
}

export interface MyRolesData {
  employee: MyEmployeeProfile
  roles: string[]
}

export interface MasterRole {
  id: string
  name: string
  displayName: string
}

export interface RoleAssignmentRow {
  employeeId: number
  employeeName: string
  employeeEmail: string
  roleId: string
  roleName: string
  displayName: string
  assignedAt: string
}

export interface EmployeeRoleDetailRow {
  employeeId: number
  employeeName: string
  roleId: string
  roleName: string
  displayName: string
  assignedAt: string
}

export interface EmployeeRolesData {
  employee: {
    id: number
    name: string
  }
  roles: EmployeeRoleDetailRow[]
}

export interface AssignRolesPayload {
  employeeId: number
  roleIds: string[]
}

export interface AssignRolesResult {
  message: string
  employeeId: number
  assignedRoles: string[]
}

export interface DisableAllRolesPayload {
  employeeId: number
}

export interface DisableAllRolesResult {
  message: string
  employeeId: number
}

export interface UpdateRolesPayload {
  employeeId: number
  assignRoleIds?: string[]
  disableRoleIds?: string[]
}

export interface UpdateRolesResult {
  message: string
  assigned: string[]
  disabled: string[]
}
