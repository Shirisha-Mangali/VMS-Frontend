import { useNavigate } from 'react-router-dom'
import { useAuth } from '../../hooks/useAuth'
import { useRoles } from '../../hooks/useRoles'
import { ROUTES } from '../../routes/routePaths'

function Navbar() {
  const { logout } = useAuth()
  const { employee } = useRoles()
  const navigate = useNavigate()

  function handleLogout() {
    logout()
    navigate(ROUTES.LOGIN, { replace: true })
  }

  return (
    <header className="flex items-center justify-between border-b border-slate-200 px-4 py-3 dark:border-slate-700">
      <span className="font-semibold text-slate-900 dark:text-slate-100">
        VMS — Visitor Management
      </span>
      <div className="flex items-center gap-3 text-sm">
        {employee && <span className="text-slate-500">{employee.name}</span>}
        <button
          type="button"
          onClick={handleLogout}
          className="rounded-md border border-slate-300 px-3 py-1 hover:bg-slate-50 dark:border-slate-600 dark:hover:bg-slate-800"
        >
          Sign out
        </button>
      </div>
    </header>
  )
}

export default Navbar
