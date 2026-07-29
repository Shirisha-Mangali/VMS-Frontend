import type { ReactNode } from 'react'

interface NavSectionProps {
  title: string
  children: ReactNode
}

function NavSection({ title, children }: NavSectionProps) {
  return (
    <div className="mb-4">
      <p className="mb-1 px-3 text-xs font-semibold uppercase tracking-wide text-slate-400">
        {title}
      </p>
      <nav className="space-y-1">{children}</nav>
    </div>
  )
}

export default NavSection
