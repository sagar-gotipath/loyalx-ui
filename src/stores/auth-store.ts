import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { Role } from '@/lib/roles'

export type KycStatus = 'not_started' | 'pending' | 'verified' | 'rejected'

export type FileRef = {
  name: string
  size: number
  type: string
  dataUrl: string
}

export type KycSubmission = {
  // Step 1 — Business
  legalName: string
  businessType: 'sole_prop' | 'partnership' | 'private_ltd' | 'public_ltd' | 'ngo' | 'other'
  tradeLicenseNumber: string
  yearEstablished: number
  registeredAddress: string
  principalActivity: string
  tradeLicenseFile?: FileRef

  // Step 2 — Tax
  tin: string
  vatBin?: string
  tinCertificateFile?: FileRef
  vatCertificateFile?: FileRef

  // Step 3 — Authorized Signatory
  signatoryName: string
  designation: string
  nidNumber: string
  mobileNumber: string
  nidFrontFile?: FileRef
  nidBackFile?: FileRef
  signatureSpecimenFile?: FileRef

  // Step 4 — Banking / Payout
  payoutMethod: 'bank' | 'bkash' | 'nagad'
  bankName?: string
  branchName?: string
  accountNumber?: string
  accountTitle?: string
  routingNumber?: string
  mfsNumber?: string
  mfsAccountTitle?: string
  bankProofFile?: FileRef

  submittedAt?: string
}

interface AuthState {
  role: Role
  kycStatus: KycStatus
  kycSubmission: KycSubmission | null
  kycRejectionReason?: string
  setRole: (role: Role) => void
  setKycStatus: (status: KycStatus) => void
  submitKyc: (submission: KycSubmission) => void
  setKycRejection: (reason: string) => void
  resetKyc: () => void
}

export const useAuth = create<AuthState>()(
  persist(
    (set) => ({
      role: 'tenant',
      kycStatus: 'verified',
      kycSubmission: null,
      kycRejectionReason: undefined,
      setRole: (role) => set({ role }),
      setKycStatus: (kycStatus) => set({ kycStatus }),
      submitKyc: (submission) =>
        set({
          kycStatus: 'pending',
          kycSubmission: { ...submission, submittedAt: new Date().toISOString() },
          kycRejectionReason: undefined,
        }),
      setKycRejection: (reason) =>
        set({ kycStatus: 'rejected', kycRejectionReason: reason }),
      resetKyc: () =>
        set({
          kycStatus: 'not_started',
          kycSubmission: null,
          kycRejectionReason: undefined,
        }),
    }),
    { name: 'loyalx.auth' }
  )
)
