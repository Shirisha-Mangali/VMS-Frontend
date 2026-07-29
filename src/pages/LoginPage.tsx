import LoginForm from '../components/auth/LoginForm'

function LoginPage() {
  return (
    <div className="flex min-h-svh flex-col items-center justify-center gap-6 p-4">
      <div className="text-center">
        <h1 className="text-xl font-semibold text-slate-900 dark:text-slate-100">
          VMS — Visitor Management System
        </h1>
        <p className="mt-1 text-sm text-slate-500">Sign in to continue</p>
      </div>
      <LoginForm />
    </div>
  )
}

export default LoginPage
