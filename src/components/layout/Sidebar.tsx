import { NavLink } from 'react-router-dom'
import { ROUTES } from '../../routes/routePaths'
import { useRoles } from '../../hooks/useRoles'
import NavSection from './NavSection'

const linkClass = ({ isActive }: { isActive: boolean }) =>
  `block rounded-md px-3 py-2 text-sm ${
    isActive
      ? 'bg-slate-900 text-white dark:bg-slate-200 dark:text-slate-900'
      : 'text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800'
  }`

function Sidebar() {
  const { isAdmin, isFrontDesk } = useRoles()

  return (
    <aside className="w-56 shrink-0 border-r border-slate-200 p-3 dark:border-slate-700">
      <NavSection title="Employee">
        <NavLink to={ROUTES.HOME} end className={linkClass}>
          Dashboard
        </NavLink>
        <NavLink to={ROUTES.PROFILE} className={linkClass}>
          Profile
        </NavLink>
        <NavLink to={ROUTES.INVITATIONS.MY} className={linkClass}>
          My Invitations
        </NavLink>
        <NavLink to={ROUTES.INVITATIONS.NEW} className={linkClass}>
          New Invitation
        </NavLink>
        <NavLink to={ROUTES.VISITS.MY_TODAY} className={linkClass}>
          My Today's Visits
        </NavLink>
      </NavSection>

      {isFrontDesk && (
        <NavSection title="Front Desk">
          <NavLink to={ROUTES.FRONT_DESK.TODAY} className={linkClass}>
            Today's Visits
          </NavLink>
        </NavSection>
      )}

      {isAdmin && (
        <NavSection title="Admin">
          <NavLink to={ROUTES.ADMIN.INVITATIONS} className={linkClass}>
            All Invitations
          </NavLink>
          <NavLink to={ROUTES.ADMIN.VISITS} className={linkClass}>
            All Visits
          </NavLink>
          <NavLink to={ROUTES.ADMIN.ROLES} className={linkClass}>
            Role Assignments
          </NavLink>
        </NavSection>
      )}
    </aside>
  )
}

export default Sidebar
