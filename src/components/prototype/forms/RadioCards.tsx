import { Check, type LucideIcon } from 'lucide-react'
import { cn } from '@/lib/utils'

export interface RadioCardOption<T extends string> {
  value: T
  label: string
  description?: string
  icon?: LucideIcon
  disabled?: boolean
  badge?: string
}

interface RadioCardsProps<T extends string> {
  value: T | undefined
  onChange: (value: T) => void
  options: RadioCardOption<T>[]
  columns?: 1 | 2 | 3 | 4
  orientation?: 'vertical' | 'horizontal'
}

export function RadioCards<T extends string>({
  value,
  onChange,
  options,
  columns = 2,
  orientation = 'horizontal',
}: RadioCardsProps<T>) {
  const gridClass = {
    1: 'grid-cols-1',
    2: 'grid-cols-1 sm:grid-cols-2',
    3: 'grid-cols-1 sm:grid-cols-2 md:grid-cols-3',
    4: 'grid-cols-2 sm:grid-cols-3 md:grid-cols-4',
  }[columns]

  return (
    <div className={cn('grid gap-2', gridClass)}>
      {options.map((opt) => {
        const isSelected = value === opt.value
        const Icon = opt.icon
        return (
          <button
            key={opt.value}
            type="button"
            disabled={opt.disabled}
            onClick={() => onChange(opt.value)}
            className={cn(
              'relative text-left rounded-lg border px-4 py-3 transition-all cursor-pointer',
              isSelected
                ? 'border-foreground bg-surface-muted ring-1 ring-foreground'
                : 'border-border hover:border-border-strong hover:bg-surface-muted/50',
              opt.disabled && 'opacity-50 cursor-not-allowed'
            )}
          >
            {opt.badge && (
              <span className="absolute -top-2 left-3 bg-foreground text-background text-[9px] font-medium px-1.5 py-0.5 rounded tracking-widest uppercase">
                {opt.badge}
              </span>
            )}
            {isSelected && <Check className="absolute top-3 right-3 size-4 shrink-0" />}

            {orientation === 'horizontal' ? (
              <div className="flex items-start gap-3 pr-6">
                {Icon && (
                  <div className="size-8 rounded-md bg-muted flex items-center justify-center shrink-0 mt-0.5">
                    <Icon className="size-4" />
                  </div>
                )}
                <div className="min-w-0">
                  <p className="text-sm font-medium">{opt.label}</p>
                  {opt.description && (
                    <p className="text-xs text-muted-foreground mt-0.5">{opt.description}</p>
                  )}
                </div>
              </div>
            ) : (
              <div className="pr-6">
                {Icon && (
                  <div className="size-8 rounded-md bg-muted flex items-center justify-center mb-2">
                    <Icon className="size-4" />
                  </div>
                )}
                <p className="text-sm font-medium">{opt.label}</p>
                {opt.description && (
                  <p className="text-xs text-muted-foreground mt-0.5">{opt.description}</p>
                )}
              </div>
            )}
          </button>
        )
      })}
    </div>
  )
}
