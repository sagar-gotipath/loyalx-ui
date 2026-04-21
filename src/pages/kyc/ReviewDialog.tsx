import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { FileCheck2 } from 'lucide-react'
import type { KycSubmission } from '@/stores/auth-store'
import { BUSINESS_TYPE_OPTIONS, PAYOUT_METHOD_OPTIONS } from '@/stores/kyc-wizard-store'

interface ReviewDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  submission: KycSubmission
  onConfirm: () => void
  isSubmitting: boolean
}

export function ReviewDialog({
  open,
  onOpenChange,
  submission,
  onConfirm,
  isSubmitting,
}: ReviewDialogProps) {
  const businessType = BUSINESS_TYPE_OPTIONS.find((o) => o.value === submission.businessType)?.label
  const payoutMethod = PAYOUT_METHOD_OPTIONS.find((o) => o.value === submission.payoutMethod)?.label

  const uploadedCount = [
    submission.tradeLicenseFile,
    submission.tinCertificateFile,
    submission.vatCertificateFile,
    submission.nidFrontFile,
    submission.nidBackFile,
    submission.signatureSpecimenFile,
    submission.bankProofFile,
  ].filter(Boolean).length

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-lg">
        <DialogHeader>
          <DialogTitle>Review before submit</DialogTitle>
          <DialogDescription>
            Once you submit, the LoyalX team will review your documents within 1–2 business days.
            You won't be able to edit until the review completes.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4 max-h-[50vh] overflow-y-auto">
          <Section label="Business">
            <Row label="Legal name" value={submission.legalName} />
            <Row label="Type" value={businessType} />
            <Row label="Trade license" value={submission.tradeLicenseNumber} />
            <Row label="Year" value={submission.yearEstablished} />
          </Section>

          <Section label="Tax">
            <Row label="TIN" value={submission.tin} />
            {submission.vatBin && <Row label="VAT/BIN" value={submission.vatBin} />}
          </Section>

          <Section label="Signatory">
            <Row label="Name" value={submission.signatoryName} />
            <Row label="Designation" value={submission.designation} />
            <Row label="NID" value={submission.nidNumber} />
            <Row label="Mobile" value={submission.mobileNumber} />
          </Section>

          <Section label="Payout">
            <Row label="Method" value={payoutMethod} />
            {submission.payoutMethod === 'bank' ? (
              <>
                <Row label="Bank" value={submission.bankName} />
                <Row label="Branch" value={submission.branchName} />
                <Row label="Account #" value={submission.accountNumber} />
                <Row label="Title" value={submission.accountTitle} />
              </>
            ) : (
              <>
                <Row label="Merchant #" value={submission.mfsNumber} />
                <Row label="Title" value={submission.mfsAccountTitle} />
              </>
            )}
          </Section>

          <div className="flex items-center gap-2 rounded-md border border-border bg-surface-muted px-3 py-2.5 text-sm">
            <FileCheck2 className="size-4 text-muted-foreground shrink-0" />
            <span>
              <span className="font-medium tabular-nums">{uploadedCount}</span>{' '}
              {uploadedCount === 1 ? 'document' : 'documents'} attached
            </span>
          </div>
        </div>

        <DialogFooter>
          <Button
            variant="outline"
            onClick={() => onOpenChange(false)}
            disabled={isSubmitting}
          >
            Back to edit
          </Button>
          <Button onClick={onConfirm} disabled={isSubmitting}>
            {isSubmitting ? (
              <>
                <span className="inline-block size-3 rounded-full border-2 border-current border-t-transparent animate-spin" />
                Submitting...
              </>
            ) : (
              'Submit for review'
            )}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}

function Section({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-1.5">
        {label}
      </p>
      <div className="space-y-1 rounded-md border border-border px-3 py-2.5">{children}</div>
    </div>
  )
}

function Row({ label, value }: { label: string; value: string | number | undefined }) {
  return (
    <div className="flex items-start justify-between gap-4 text-sm">
      <span className="text-muted-foreground shrink-0">{label}</span>
      <span className="font-medium text-right truncate">{value || '—'}</span>
    </div>
  )
}
