import { cn } from '@/lib/utils'

interface TokenSwatchProps {
  name: string
  token: string
  description?: string
  className?: string
  textOnSwatch?: boolean
}

export function TokenSwatch({
  name,
  token,
  description,
  className,
  textOnSwatch,
}: TokenSwatchProps) {
  return (
    <div className="flex items-center gap-4 rounded-md border border-border bg-card p-3">
      <div
        className={cn(
          'size-12 shrink-0 rounded-md border border-border flex items-center justify-center',
          className
        )}
      >
        {textOnSwatch && <span className="text-xs font-medium">Aa</span>}
      </div>
      <div className="min-w-0 flex-1">
        <p className="text-sm font-medium text-foreground truncate">{name}</p>
        <p className="text-xs text-muted-foreground font-mono truncate">{token}</p>
        {description && (
          <p className="text-xs text-muted-foreground mt-0.5 truncate">{description}</p>
        )}
      </div>
    </div>
  )
}

export function SectionHeader({ title, description, id }: { title: string; description?: string; id?: string }) {
  return (
    <div id={id} className="mb-6 scroll-mt-20">
      <h2 className="text-2xl font-semibold tracking-tight text-foreground">{title}</h2>
      {description && <p className="text-sm text-muted-foreground mt-1">{description}</p>}
    </div>
  )
}

export function SubsectionHeader({ title, description }: { title: string; description?: string }) {
  return (
    <div className="mb-4 mt-8 first:mt-0">
      <h3 className="text-base font-semibold text-foreground">{title}</h3>
      {description && <p className="text-sm text-muted-foreground mt-0.5">{description}</p>}
    </div>
  )
}
