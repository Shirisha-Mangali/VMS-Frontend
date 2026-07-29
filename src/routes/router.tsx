import { createBrowserRouter } from 'react-router-dom'
import { ROUTES } from './routePaths'
import ProtectedRoute from './ProtectedRoute'
import RoleGuard from './RoleGuard'
import AppShell from '../components/layout/AppShell'
import LoginPage from '../pages/LoginPage'
import DashboardPage from '../pages/DashboardPage'
import ProfilePage from '../pages/ProfilePage'
import NotFoundPage from '../pages/NotFoundPage'
import MyInvitationsPage from '../pages/invitations/MyInvitationsPage'
import CreateInvitationPage from '../pages/invitations/CreateInvitationPage'
import MyTodayVisitsPage from '../pages/visits/MyTodayVisitsPage'
import FrontDeskTodayPage from '../pages/visits/FrontDeskTodayPage'
import AdminInvitationsPage from '../pages/invitations/AdminInvitationsPage'
import AdminInvitationDetailPage from '../pages/invitations/AdminInvitationDetailPage'
import AdminVisitsPage from '../pages/visits/AdminVisitsPage'
import AdminRoleAssignmentsPage from '../pages/roles/AdminRoleAssignmentsPage'
import AdminEmployeeRolesPage from '../pages/roles/AdminEmployeeRolesPage'

export const router = createBrowserRouter([
  {
    path: ROUTES.LOGIN,
    element: <LoginPage />,
  },
  {
    path: ROUTES.HOME,
    element: (
      <ProtectedRoute>
        <AppShell />
      </ProtectedRoute>
    ),
    children: [
      { index: true, element: <DashboardPage /> },
      { path: ROUTES.PROFILE.slice(1), element: <ProfilePage /> },
      { path: ROUTES.INVITATIONS.MY.slice(1), element: <MyInvitationsPage /> },
      { path: ROUTES.INVITATIONS.NEW.slice(1), element: <CreateInvitationPage /> },
      { path: ROUTES.VISITS.MY_TODAY.slice(1), element: <MyTodayVisitsPage /> },
      {
        path: ROUTES.FRONT_DESK.TODAY.slice(1),
        element: (
          <RoleGuard allowedRoles={['FRONT_DESK', 'ADMIN']}>
            <FrontDeskTodayPage />
          </RoleGuard>
        ),
      },
      {
        path: ROUTES.ADMIN.INVITATIONS.slice(1),
        element: (
          <RoleGuard allowedRoles={['ADMIN']}>
            <AdminInvitationsPage />
          </RoleGuard>
        ),
      },
      {
        path: ROUTES.ADMIN.INVITATION_DETAIL_PATTERN.slice(1),
        element: (
          <RoleGuard allowedRoles={['ADMIN']}>
            <AdminInvitationDetailPage />
          </RoleGuard>
        ),
      },
      {
        path: ROUTES.ADMIN.VISITS.slice(1),
        element: (
          <RoleGuard allowedRoles={['ADMIN']}>
            <AdminVisitsPage />
          </RoleGuard>
        ),
      },
      {
        path: ROUTES.ADMIN.ROLES.slice(1),
        element: (
          <RoleGuard allowedRoles={['ADMIN']}>
            <AdminRoleAssignmentsPage />
          </RoleGuard>
        ),
      },
      {
        path: ROUTES.ADMIN.EMPLOYEE_ROLES_PATTERN.slice(1),
        element: (
          <RoleGuard allowedRoles={['ADMIN']}>
            <AdminEmployeeRolesPage />
          </RoleGuard>
        ),
      },
    ],
  },
  {
    path: '*',
    element: <NotFoundPage />,
  },
])
