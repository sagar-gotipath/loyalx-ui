import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { toast } from 'sonner'
import { WizardLayout } from '@/pages/setup/WizardLayout'
import { useAuth } from '@/stores/auth-store'
import { useKycWizard } from '@/stores/kyc-wizard-store'
import { Step1Business } from './Step1Business'
import { Step2Tax } from './Step2Tax'
import { Step3Signatory } from './Step3Signatory'
import { Step4Banking } from './Step4Banking'
import { ReviewDialog } from './ReviewDialog'

const STEP_LABELS = ['Business', 'Tax', 'Signatory', 'Payout']
const TOTAL_STEPS = 4

export function KycPage() {
  const navigate = useNavigate()
  const kycStatus = useAuth((s) => s.kycStatus)
  const existingSubmission = useAuth((s) => s.kycSubmission)
  const submitKyc = useAuth((s) => s.submitKyc)

  const wizard = useKycWizard()
  const hydrate = useKycWizard((s) => s.hydrate)

  const [step, setStep] = useState(1)
  const [reviewOpen, setReviewOpen] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)

  const isReadOnly = kycStatus === 'pending' || kycStatus === 'verified'

  // Hydrate wizard from existing submission (rejected → edit, pending/verified → view)
  useEffect(() => {
    if (existingSubmission) {
      hydrate(existingSubmission)
    }
    return () => {
      // leave store as-is when navigating away
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  function canContinueStep1() {
    return (
      !!wizard.legalName &&
      !!wizard.tradeLicenseNumber &&
      wizard.yearEstablished >= 1900 &&
      !!wizard.registeredAddress &&
      !!wizard.principalActivity &&
      !!wizard.tradeLicenseFile
    )
  }
  function canContinueStep2() {
    return !!wizard.tin && !!wizard.tinCertificateFile
  }
  function canContinueStep3() {
    return (
      !!wizard.signatoryName &&
      !!wizard.designation &&
      !!wizard.nidNumber &&
      !!wizard.mobileNumber &&
      !!wizard.nidFrontFile &&
      !!wizard.nidBackFile
    )
  }
  function canContinueStep4() {
    if (!wizard.bankProofFile) return false
    if (wizard.payoutMethod === 'bank') {
      return (
        !!wizard.bankName && !!wizard.branchName && !!wizard.accountNumber && !!wizard.accountTitle
      )
    }
    return !!wizard.mfsNumber && !!wizard.mfsAccountTitle
  }

  const canContinue =
    isReadOnly ||
    (step === 1 && canContinueStep1()) ||
    (step === 2 && canContinueStep2()) ||
    (step === 3 && canContinueStep3()) ||
    (step === 4 && canContinueStep4())

  function handleContinue() {
    if (isReadOnly && step < TOTAL_STEPS) {
      setStep(step + 1)
      return
    }
    if (step < TOTAL_STEPS) {
      setStep(step + 1)
    } else {
      // Step 4 → open review
      setReviewOpen(true)
    }
  }

  function handleBack() {
    if (step > 1) setStep(step - 1)
  }

  function handleSubmit() {
    setIsSubmitting(true)
    // Mock async submit
    setTimeout(() => {
      const { setBusinessField, setTaxField, setSignatoryField, setBankingField, hydrate, reset, ...submission } =
        wizard
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
      void setBusinessField; void setTaxField; void setSignatoryField; void setBankingField; void hydrate; void reset
      submitKyc(submission)
      setIsSubmitting(false)
      setReviewOpen(false)
      toast.success('KYC submitted for review', {
        description: 'Typical response time: 1-2 business days.',
      })
      reset()
      navigate('/dashboard')
    }, 1200)
  }

  const titles: Record<number, { title: string; subtitle: string }> = {
    1: {
      title: 'Business information',
      subtitle: 'Legal details of your business as it appears on official documents',
    },
    2: { title: 'Tax information', subtitle: 'Your TIN and, if applicable, VAT/BIN' },
    3: { title: 'Authorized signatory', subtitle: 'The person legally authorized to sign on behalf of the business' },
    4: { title: 'Payout method', subtitle: 'How you\u2019d like to receive settlements from LoyalX' },
  }

  const continueLabel =
    isReadOnly && step < TOTAL_STEPS
      ? 'Next'
      : step < TOTAL_STEPS
        ? 'Continue'
        : 'Review & submit'

  return (
    <>
      <WizardLayout
        step={step}
        totalSteps={TOTAL_STEPS}
        title={titles[step].title}
        subtitle={titles[step].subtitle}
        brandLabel="KYC Verification"
        exitHref="/dashboard"
        exitLabel={isReadOnly ? 'Back to dashboard' : 'Save and exit'}
        stepLabels={STEP_LABELS}
        canContinue={!!canContinue}
        continueLabel={continueLabel}
        onContinue={handleContinue}
        onBack={step > 1 ? handleBack : undefined}
        isSubmitting={isSubmitting}
        submittingLabel="Submitting..."
      >
        {step === 1 && <Step1Business />}
        {step === 2 && <Step2Tax />}
        {step === 3 && <Step3Signatory />}
        {step === 4 && <Step4Banking />}
      </WizardLayout>

      <ReviewDialog
        open={reviewOpen}
        onOpenChange={setReviewOpen}
        submission={{
          legalName: wizard.legalName,
          businessType: wizard.businessType,
          tradeLicenseNumber: wizard.tradeLicenseNumber,
          yearEstablished: wizard.yearEstablished,
          registeredAddress: wizard.registeredAddress,
          principalActivity: wizard.principalActivity,
          tradeLicenseFile: wizard.tradeLicenseFile,
          tin: wizard.tin,
          vatBin: wizard.vatBin,
          tinCertificateFile: wizard.tinCertificateFile,
          vatCertificateFile: wizard.vatCertificateFile,
          signatoryName: wizard.signatoryName,
          designation: wizard.designation,
          nidNumber: wizard.nidNumber,
          mobileNumber: wizard.mobileNumber,
          nidFrontFile: wizard.nidFrontFile,
          nidBackFile: wizard.nidBackFile,
          signatureSpecimenFile: wizard.signatureSpecimenFile,
          payoutMethod: wizard.payoutMethod,
          bankName: wizard.bankName,
          branchName: wizard.branchName,
          accountNumber: wizard.accountNumber,
          accountTitle: wizard.accountTitle,
          routingNumber: wizard.routingNumber,
          mfsNumber: wizard.mfsNumber,
          mfsAccountTitle: wizard.mfsAccountTitle,
          bankProofFile: wizard.bankProofFile,
        }}
        onConfirm={handleSubmit}
        isSubmitting={isSubmitting}
      />
    </>
  )
}
