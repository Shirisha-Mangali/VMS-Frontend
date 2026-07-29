import type { AppError } from '../../types/api'

interface ErrorBannerProps {
  error: AppError | string | null
  className?: string
}

function ErrorBanner({ error, className = '' }: ErrorBannerProps) {
  if (!error) return null

  const message = typeof error === 'string' ? error : error.message
  const details = typeof error === 'string' ? undefined : error.errors

  return (
    <div
      role="alert"
      className={`rounded-md border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800 ${className}`}
    >
      <p className="font-medium">{message}</p>
      {details && details.length > 0 && (
        <ul className="mt-1 list-disc space-y-0.5 pl-5">
          {details.map((detail) => (
            <li key={detail}>{detail}</li>
          ))}
        </ul>
      )}
    </div>
  )
}

export default ErrorBanner
