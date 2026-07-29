function ForbiddenPage() {
  return (
    <div className="rounded-md border border-amber-200 bg-amber-50 p-6 text-amber-800">
      <h1 className="text-lg font-semibold">Access restricted</h1>
      <p className="mt-1 text-sm">
        Your account doesn't have the role required to view this page. Contact an administrator if
        you believe this is incorrect.
      </p>
    </div>
  )
}

export default ForbiddenPage
