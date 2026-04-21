import { Link } from 'react-router-dom'
import {
  ShieldCheck,
  AlertTriangle,
  ArrowRight,
  FileCheck2,
  Clock,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { useAuth } from '@/stores/auth-store'
import { formatDateTime } from '@/lib/format'

export function KycGate() {
  const kycStatus = useAuth((s) => s.kycStatus)
  const submission = useAuth((s) => s.kycSubmission)
  const rejectionReason = useAuth((s) => s.kycRejectionReason)

  return (
    <div className="space-y-6">
      {/* Banner */}
      {kycStatus === 'not_started' && (
        <div className="rounded-lg border border-warning/30 bg-[var(--color-warning-subtle)] p-4 flex items-start gap-3">
          <AlertTriangle className="size-4 text-[var(--color-warning-700)] shrink-0 mt-0.5" />
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-[var(--color-warning-700)]">
              Complete KYC verification to unlock your platform
            </p>
            <p className="text-xs text-[var(--color-warning-700)]/80 mt-0.5">
              You won't be able to create programs, rewards, or accept partnerships until your
              business is verified by the LoyalX team.
            </p>
          </div>
        </div>
      )}

      {kycStatus === 'pending' && (
        <div className="rounded-lg border border-warning/30 bg-[var(--color-warning-subtle)] p-4 flex items-start gap-3">
          <div className="size-2 rounded-full bg-warning animate-pulse mt-2 shrink-0" />
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-[var(--color-warning-700)]">
              Under review by the LoyalX team
            </p>
            <p className="text-xs text-[var(--color-warning-700)]/80 mt-0.5">
              {submission?.submittedAt
                ? `Submitted ${formatDateTime(submission.submittedAt)}. `
                : ''}
              Typical response: 1-2 business days. We'll notify you when there's an update.
            </p>
          </div>
        </div>
      )}

      {kycStatus === 'rejected' && (
        <div className="rounded-lg border border-destructive/30 bg-[var(--color-danger-50)] p-4 flex items-start gap-3">
          <AlertTriangle className="size-4 text-destructive shrink-0 mt-0.5" />
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-destructive">Verification rejected</p>
            {rejectionReason && (
              <p className="text-sm text-destructive/90 mt-1">{rejectionReason}</p>
            )}
            <p className="text-xs text-destructive/80 mt-1">
              Review the feedback above, update your submission, and resubmit.
            </p>
          </div>
        </div>
      )}

      {/* Main CTA card */}
      <Card>
        <CardHeader className="space-y-3">
          <div className="size-12 rounded-lg bg-primary text-primary-foreground flex items-center justify-center">
            {kycStatus === 'pending' ? (
              <Clock className="size-6" />
            ) : kycStatus === 'rejected' ? (
              <FileCheck2 className="size-6" />
            ) : (
              <ShieldCheck className="size-6" />
            )}
          </div>
          <div>
            <CardTitle className="text-xl">
              {kycStatus === 'pending'
                ? 'Your submission is in review'
                : kycStatus === 'rejected'
                  ? 'Update and resubmit your KYC'
                  : 'Verify your business to get started'}
            </CardTitle>
            <CardDescription className="mt-1.5">
              {kycStatus === 'pending'
                ? 'Nothing to do right now — the LoyalX team is reviewing your documents. You can view what you submitted below.'
                : kycStatus === 'rejected'
                  ? 'Edit the fields flagged in the review feedback, re-upload any missing documents, and submit again.'
                  : 'LoyalX requires every tenant and partner to verify their business identity. This takes about 5 minutes — you\u2019ll need your trade license, TIN, NID of the authorized signatory, and bank/MFS details.'}
            </CardDescription>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Quick overview of what's needed */}
          {(kycStatus === 'not_started' || kycStatus === 'rejected') && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <StepPill index={1} label="Business information" description="Trade license + details" />
              <StepPill index={2} label="Tax information" description="TIN + optional VAT/BIN" />
              <StepPill index={3} label="Authorized signatory" description="NID front + back" />
              <StepPill index={4} label="Payout method" description="Bank, bKash, or Nagad" />
            </div>
          )}

          {kycStatus === 'pending' && submission && (
            <div className="rounded-md border border-border bg-surface-muted p-4 space-y-2">
              <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Submission summary
              </p>
              <div className="grid grid-cols-2 gap-x-6 gap-y-1.5 text-sm">
                <span className="text-muted-foreground">Legal name</span>
                <span className="font-medium">{submission.legalName}</span>
                <span className="text-muted-foreground">Business type</span>
                <span className="font-medium capitalize">
                  {submission.businessType.replace('_', ' ')}
                </span>
                <span className="text-muted-foreground">Signatory</span>
                <span className="font-medium">{submission.signatoryName}</span>
                <span className="text-muted-foreground">Payout</span>
                <span className="font-medium capitalize">{submission.payoutMethod}</span>
              </div>
            </div>
          )}

          <div className="flex items-center gap-3 pt-1">
            <Button size="lg" asChild>
              <Link to="/kyc">
                {kycStatus === 'pending'
                  ? 'View submission'
                  : kycStatus === 'rejected'
                    ? 'Edit and resubmit'
                    : 'Start verification'}
                <ArrowRight />
              </Link>
            </Button>
            <p className="text-xs text-muted-foreground">~5 minutes · All fields required</p>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

function StepPill({
  index,
  label,
  description,
}: {
  index: number
  label: string
  description: string
}) {
  return (
    <div className="flex items-center gap-3 rounded-md border border-border bg-surface-muted/50 px-3 py-2.5">
      <div className="size-7 rounded-full bg-card border border-border flex items-center justify-center text-xs font-semibold tabular-nums shrink-0">
        {index}
      </div>
      <div className="min-w-0">
        <p className="text-sm font-medium leading-tight">{label}</p>
        <p className="text-xs text-muted-foreground leading-tight mt-0.5">{description}</p>
      </div>
    </div>
  )
}
