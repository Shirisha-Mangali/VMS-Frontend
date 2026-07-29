export const ROUTES = {
  LOGIN: '/login',
  HOME: '/',
  PROFILE: '/profile',

  INVITATIONS: {
    MY: '/invitations/my',
    NEW: '/invitations/new',
  },

  VISITS: {
    MY_TODAY: '/visits/my-today',
  },

  FRONT_DESK: {
    TODAY: '/front-desk/today',
  },

  ADMIN: {
    INVITATIONS: '/admin/invitations',
    INVITATION_DETAIL_PATTERN: '/admin/invitations/:invitationId',
    invitationDetail: (invitationId: string) => `/admin/invitations/${invitationId}`,

    VISITS: '/admin/visits',

    ROLES: '/admin/roles',
    EMPLOYEE_ROLES_PATTERN: '/admin/roles/employee/:employeeId',
    employeeRoles: (employeeId: number | string) => `/admin/roles/employee/${employeeId}`,
  },
} as const
