import { Link } from 'react-router-dom'
import { ROUTES } from '../routes/routePaths'

function NotFoundPage() {
  return (
    <div className="rounded-md border border-slate-200 p-6 text-center">
      <h1 className="text-lg font-semibold text-slate-900">Page not found</h1>
      <p className="mt-1 text-sm text-slate-500">The page you're looking for doesn't exist.</p>
      <Link
        to={ROUTES.HOME}
        className="mt-4 inline-block text-sm font-medium text-blue-600 hover:underline"
      >
        Back to dashboard
      </Link>
    </div>
  )
}

export default NotFoundPage
