import { Eye } from 'lucide-react'
import { cn } from '@/lib/utils'

export function LivePreview({
  title = 'Live preview',
  children,
  className,
}: {
  title?: string
  children: React.ReactNode
  className?: string
}) {
  return (
    <aside
      className={cn(
        'lg:sticky lg:top-20 rounded-lg border border-border bg-card p-5 space-y-4',
        className
      )}
    >
      <div className="flex items-center gap-2">
        <Eye className="size-3.5 text-muted-foreground" />
        <p className="text-xs font-medium tracking-widest text-muted-foreground uppercase">
          {title}
        </p>
      </div>
      {children}
    </aside>
  )
}

export function CalloutWarning({
  children,
  className,
}: {
  children: React.ReactNode
  className?: string
}) {
  return (
    <div
      className={cn(
        'rounded-md border border-warning/30 bg-[var(--color-warning-subtle)] p-3 text-xs text-[var(--color-warning-700)]',
        className
      )}
    >
      {children}
    </div>
  )
}

export function CalloutInfo({
  children,
  className,
}: {
  children: React.ReactNode
  className?: string
}) {
  return (
    <div
      className={cn(
        'rounded-md border border-border bg-surface-muted p-3 text-xs text-muted-foreground',
        className
      )}
    >
      {children}
    </div>
  )
}
