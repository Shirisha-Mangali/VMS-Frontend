interface EmptyStateProps {
  message?: string
}

function EmptyState({ message = 'No records found.' }: EmptyStateProps) {
  return (
    <div className="flex items-center justify-center rounded-md border border-dashed border-slate-300 py-10 text-sm text-slate-500">
      {message}
    </div>
  )
}

export default EmptyState
