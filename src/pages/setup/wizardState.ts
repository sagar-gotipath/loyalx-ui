import { create } from 'zustand'

export type ProgramType = 'loyalty' | 'cashback' | 'referral' | 'campaign' | 'hybrid'

export type TierDraft = {
  name: string
  color: string
  minPoints: number
  maxPoints: number
  multiplier: number
}

export type RuleToggle = {
  enabled: boolean
  // purchase
  pointsPerUnit?: number
  perAmount?: number
  // signup/birthday/first_purchase
  bonusPoints?: number
  // daily login
  pointsPerLogin?: number
  // referral
  referrerPoints?: number
  referredPoints?: number
}

export type RewardDraft = {
  id: string
  name: string
  pointsCost: number
  type: 'Voucher' | 'Physical' | 'Generated Code'
  stock: number | null
}

interface WizardState {
  // Step 1: Program
  programName: string
  programType: ProgramType | ''
  pointsLabel: string
  description: string

  // Step 2: Tiers
  tierCount: 0 | 2 | 3 | 4
  tiers: TierDraft[]

  // Step 3: Rules
  rules: {
    purchase: RuleToggle
    signup_bonus: RuleToggle
    daily_login: RuleToggle
    referral: RuleToggle
    birthday: RuleToggle
    first_purchase: RuleToggle
  }

  // Step 4: Rewards
  rewards: RewardDraft[]

  // Setters
  setProgramField: <K extends keyof Pick<WizardState, 'programName' | 'programType' | 'pointsLabel' | 'description'>>(
    key: K,
    value: WizardState[K]
  ) => void
  setTierCount: (count: 0 | 2 | 3 | 4) => void
  updateTier: (index: number, patch: Partial<TierDraft>) => void
  setRule: <K extends keyof WizardState['rules']>(key: K, patch: Partial<RuleToggle>) => void
  addReward: (r: RewardDraft) => void
  removeReward: (id: string) => void
  reset: () => void
}

const DEFAULT_TIERS: Record<2 | 3 | 4, TierDraft[]> = {
  2: [
    { name: 'Silver', color: '#C0C0C0', minPoints: 0, maxPoints: 999, multiplier: 1.0 },
    { name: 'Gold', color: '#FFD700', minPoints: 1000, maxPoints: 999999, multiplier: 1.5 },
  ],
  3: [
    { name: 'Silver', color: '#C0C0C0', minPoints: 0, maxPoints: 999, multiplier: 1.0 },
    { name: 'Gold', color: '#FFD700', minPoints: 1000, maxPoints: 4999, multiplier: 1.5 },
    { name: 'Platinum', color: '#E5E4E2', minPoints: 5000, maxPoints: 999999, multiplier: 2.0 },
  ],
  4: [
    { name: 'Bronze', color: '#CD7F32', minPoints: 0, maxPoints: 499, multiplier: 1.0 },
    { name: 'Silver', color: '#C0C0C0', minPoints: 500, maxPoints: 1999, multiplier: 1.25 },
    { name: 'Gold', color: '#FFD700', minPoints: 2000, maxPoints: 9999, multiplier: 1.5 },
    { name: 'Platinum', color: '#E5E4E2', minPoints: 10000, maxPoints: 999999, multiplier: 2.0 },
  ],
}

export const INITIAL_WIZARD_STATE: Omit<
  WizardState,
  'setProgramField' | 'setTierCount' | 'updateTier' | 'setRule' | 'addReward' | 'removeReward' | 'reset'
> = {
  programName: '',
  programType: '',
  pointsLabel: 'Points',
  description: '',
  tierCount: 3,
  tiers: DEFAULT_TIERS[3],
  rules: {
    purchase: { enabled: true, pointsPerUnit: 1, perAmount: 100 },
    signup_bonus: { enabled: true, bonusPoints: 500 },
    daily_login: { enabled: false, pointsPerLogin: 10 },
    referral: { enabled: false, referrerPoints: 500, referredPoints: 250 },
    birthday: { enabled: false, bonusPoints: 1000 },
    first_purchase: { enabled: false, bonusPoints: 200 },
  },
  rewards: [],
}

export const useWizard = create<WizardState>()((set) => ({
  ...INITIAL_WIZARD_STATE,
  setProgramField: (key, value) => set({ [key]: value } as Pick<WizardState, typeof key>),
  setTierCount: (count) =>
    set({
      tierCount: count,
      tiers: count === 0 ? [] : DEFAULT_TIERS[count],
    }),
  updateTier: (index, patch) =>
    set((s) => ({
      tiers: s.tiers.map((t, i) => (i === index ? { ...t, ...patch } : t)),
    })),
  setRule: (key, patch) =>
    set((s) => ({
      rules: { ...s.rules, [key]: { ...s.rules[key], ...patch } },
    })),
  addReward: (r) => set((s) => ({ rewards: [...s.rewards, r] })),
  removeReward: (id) => set((s) => ({ rewards: s.rewards.filter((r) => r.id !== id) })),
  reset: () => set(INITIAL_WIZARD_STATE),
}))

export const PROGRAM_TYPE_OPTIONS: { value: ProgramType; label: string; description: string }[] = [
  { value: 'loyalty', label: 'Loyalty', description: 'Standard points-per-purchase program' },
  { value: 'cashback', label: 'Cashback', description: 'Earn a percentage back as points' },
  { value: 'referral', label: 'Referral', description: 'Reward members for bringing friends' },
  { value: 'campaign', label: 'Campaign', description: 'Short-term promotional program' },
  { value: 'hybrid', label: 'Hybrid', description: 'Combination of multiple models' },
]
