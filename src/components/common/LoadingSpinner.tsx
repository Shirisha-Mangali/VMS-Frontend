interface LoadingSpinnerProps {
  label?: string
  fullPage?: boolean
}

function LoadingSpinner({ label = 'Loading…', fullPage = false }: LoadingSpinnerProps) {
  return (
    <div
      className={
        fullPage
          ? 'flex min-h-svh items-center justify-center gap-3'
          : 'flex items-center justify-center gap-3 py-10'
      }
      role="status"
      aria-live="polite"
    >
      <span className="h-5 w-5 animate-spin rounded-full border-2 border-slate-300 border-t-slate-600" />
      <span className="text-sm text-slate-500">{label}</span>
    </div>
  )
}

export default LoadingSpinner
