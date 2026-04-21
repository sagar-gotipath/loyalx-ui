import { create } from 'zustand'
import type { KycSubmission } from '@/stores/auth-store'

type BusinessFields = Pick<
  KycSubmission,
  | 'legalName'
  | 'businessType'
  | 'tradeLicenseNumber'
  | 'yearEstablished'
  | 'registeredAddress'
  | 'principalActivity'
  | 'tradeLicenseFile'
>

type TaxFields = Pick<
  KycSubmission,
  'tin' | 'vatBin' | 'tinCertificateFile' | 'vatCertificateFile'
>

type SignatoryFields = Pick<
  KycSubmission,
  | 'signatoryName'
  | 'designation'
  | 'nidNumber'
  | 'mobileNumber'
  | 'nidFrontFile'
  | 'nidBackFile'
  | 'signatureSpecimenFile'
>

type BankingFields = Pick<
  KycSubmission,
  | 'payoutMethod'
  | 'bankName'
  | 'branchName'
  | 'accountNumber'
  | 'accountTitle'
  | 'routingNumber'
  | 'mfsNumber'
  | 'mfsAccountTitle'
  | 'bankProofFile'
>

interface KycWizardState extends KycSubmission {
  setBusinessField: <K extends keyof BusinessFields>(key: K, value: BusinessFields[K]) => void
  setTaxField: <K extends keyof TaxFields>(key: K, value: TaxFields[K]) => void
  setSignatoryField: <K extends keyof SignatoryFields>(key: K, value: SignatoryFields[K]) => void
  setBankingField: <K extends keyof BankingFields>(key: K, value: BankingFields[K]) => void
  hydrate: (submission: KycSubmission) => void
  reset: () => void
}

export const INITIAL_KYC_STATE: KycSubmission = {
  legalName: '',
  businessType: 'private_ltd',
  tradeLicenseNumber: '',
  yearEstablished: new Date().getFullYear(),
  registeredAddress: '',
  principalActivity: '',
  tradeLicenseFile: undefined,

  tin: '',
  vatBin: '',
  tinCertificateFile: undefined,
  vatCertificateFile: undefined,

  signatoryName: '',
  designation: '',
  nidNumber: '',
  mobileNumber: '',
  nidFrontFile: undefined,
  nidBackFile: undefined,
  signatureSpecimenFile: undefined,

  payoutMethod: 'bank',
  bankName: '',
  branchName: '',
  accountNumber: '',
  accountTitle: '',
  routingNumber: '',
  mfsNumber: '',
  mfsAccountTitle: '',
  bankProofFile: undefined,
}

export const useKycWizard = create<KycWizardState>()((set) => ({
  ...INITIAL_KYC_STATE,
  setBusinessField: (key, value) => set({ [key]: value } as Partial<KycWizardState>),
  setTaxField: (key, value) => set({ [key]: value } as Partial<KycWizardState>),
  setSignatoryField: (key, value) => set({ [key]: value } as Partial<KycWizardState>),
  setBankingField: (key, value) => set({ [key]: value } as Partial<KycWizardState>),
  hydrate: (submission) => set({ ...submission }),
  reset: () => set(INITIAL_KYC_STATE),
}))

export const BUSINESS_TYPE_OPTIONS: {
  value: KycSubmission['businessType']
  label: string
  description: string
}[] = [
  { value: 'sole_prop', label: 'Sole Proprietorship', description: 'Single owner, simplest structure' },
  { value: 'partnership', label: 'Partnership', description: 'Two or more partners' },
  { value: 'private_ltd', label: 'Private Limited', description: 'Private limited company (Pvt Ltd)' },
  { value: 'public_ltd', label: 'Public Limited', description: 'Publicly listed (PLC)' },
  { value: 'ngo', label: 'NGO / Non-profit', description: 'Registered NGO or society' },
  { value: 'other', label: 'Other', description: 'Trust, cooperative, or other' },
]

export const PAYOUT_METHOD_OPTIONS: {
  value: KycSubmission['payoutMethod']
  label: string
  description: string
}[] = [
  { value: 'bank', label: 'Bank account', description: 'Direct bank transfer' },
  { value: 'bkash', label: 'bKash Merchant', description: 'bKash merchant account' },
  { value: 'nagad', label: 'Nagad Merchant', description: 'Nagad merchant account' },
]
