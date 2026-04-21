import { Link } from 'react-router-dom'
import { ChevronLeft, X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

interface WizardLayoutProps {
  step: number // 1-indexed
  totalSteps: number
  title: string
  subtitle?: string
  children: React.ReactNode
  // Optional branding / navigation
  brandLabel?: string // defaults to "Setup"
  exitHref?: string // defaults to /dashboard
  exitLabel?: string // defaults to "Skip setup"
  stepLabels?: string[] // defaults to Setup wizard labels
  // Footer control
  canContinue?: boolean
  continueLabel?: React.ReactNode
  onContinue: () => void
  onBack?: () => void
  isSubmitting?: boolean
  submittingLabel?: string
}

export function WizardLayout({
  step,
  totalSteps,
  title,
  subtitle,
  children,
  brandLabel = 'Setup',
  exitHref = '/dashboard',
  exitLabel = 'Skip setup',
  stepLabels,
  canContinue = true,
  continueLabel = 'Continue',
  onContinue,
  onBack,
  isSubmitting = false,
  submittingLabel = 'Launching...',
}: WizardLayoutProps) {
  const labels = stepLabels ?? ['Program', 'Tiers', 'Rules', 'Rewards']
  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Top bar */}
      <header className="h-14 border-b border-border flex items-center justify-between px-6 shrink-0">
        <div className="flex items-center gap-3">
          <span className="text-sm font-semibold tracking-tight">LoyalX</span>
          <span className="text-xs text-muted-foreground">{brandLabel}</span>
        </div>
        <Button variant="ghost" size="sm" asChild>
          <Link to={exitHref}>
            <X />
            {exitLabel}
          </Link>
        </Button>
      </header>

      {/* Progress bar */}
      <div className="border-b border-border px-6 py-4 shrink-0">
        <div className="max-w-2xl mx-auto">
          <div className="flex items-center justify-between mb-2">
            <p className="text-xs font-medium text-muted-foreground">
              Step {step} of {totalSteps}
            </p>
            <p className="text-xs text-muted-foreground">
              {Math.round((step / totalSteps) * 100)}% complete
            </p>
          </div>
          <div className="h-1 bg-muted rounded-full overflow-hidden">
            <div
              className="h-full bg-foreground transition-all duration-500 ease-out"
              style={{ width: `${(step / totalSteps) * 100}%` }}
            />
          </div>
          <div className="flex items-center justify-between mt-3">
            {Array.from({ length: totalSteps }, (_, i) => i + 1).map((n) => (
              <div
                key={n}
                className={cn(
                  'flex-1 flex items-center justify-center first:justify-start last:justify-end',
                )}
              >
                <span
                  className={cn(
                    'text-[10px] font-medium tracking-widest uppercase transition-colors',
                    n < step && 'text-foreground',
                    n === step && 'text-foreground',
                    n > step && 'text-muted-foreground'
                  )}
                >
                  {labels[n - 1] ?? `Step ${n}`}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Content */}
      <main className="flex-1 overflow-y-auto">
        <div className="max-w-2xl mx-auto px-6 py-10 pb-32">
          <div className="mb-8">
            <h1 className="text-2xl font-semibold tracking-tight">{title}</h1>
            {subtitle && <p className="text-sm text-muted-foreground mt-1">{subtitle}</p>}
          </div>
          {children}
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-border px-6 py-4 bg-background shrink-0">
        <div className="max-w-2xl mx-auto flex items-center justify-between">
          {onBack ? (
            <Button variant="ghost" onClick={onBack} disabled={isSubmitting}>
              <ChevronLeft />
              Back
            </Button>
          ) : (
            <span />
          )}
          <Button onClick={onContinue} disabled={!canContinue || isSubmitting}>
            {isSubmitting ? (
              <>
                <span className="inline-block size-3 rounded-full border-2 border-current border-t-transparent animate-spin" />
                {submittingLabel}
              </>
            ) : (
              continueLabel
            )}
          </Button>
        </div>
      </footer>
    </div>
  )
}
