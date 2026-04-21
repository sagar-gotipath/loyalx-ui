import { Construction } from 'lucide-react'

interface PagePlaceholderProps {
  title: string
  description?: string
  phase?: string
}

export function PagePlaceholder({ title, description, phase }: PagePlaceholderProps) {
  return (
    <div className="px-8 py-8 max-w-7xl mx-auto">
      <div className="mb-8">
        <h1 className="text-2xl font-semibold tracking-tight">{title}</h1>
        {description && <p className="text-sm text-muted-foreground mt-1">{description}</p>}
      </div>
      <div className="rounded-lg border border-dashed border-border bg-surface-muted px-8 py-16 text-center">
        <div className="inline-flex items-center justify-center size-12 rounded-full bg-muted mb-4">
          <Construction className="size-5 text-muted-foreground" />
        </div>
        <p className="text-sm font-medium">Coming in {phase ?? 'a later phase'}</p>
        <p className="text-xs text-muted-foreground mt-1 max-w-md mx-auto">
          This page is scaffolded but not yet built. Navigation, permissions, and role-switching are
          working.
        </p>
      </div>
    </div>
  )
}

export function PageHeader({
  title,
  description,
  actions,
}: {
  title: string
  description?: string
  actions?: React.ReactNode
}) {
  return (
    <div className="flex items-start justify-between gap-4 mb-6">
      <div className="min-w-0">
        <h1 className="text-2xl font-semibold tracking-tight">{title}</h1>
        {description && <p className="text-sm text-muted-foreground mt-1">{description}</p>}
      </div>
      {actions && <div className="flex items-center gap-2 shrink-0">{actions}</div>}
    </div>
  )
}

export function PageContainer({ children }: { children: React.ReactNode }) {
  return <div className="px-8 py-8 max-w-7xl mx-auto">{children}</div>
}
