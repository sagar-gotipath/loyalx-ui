import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import {
  PROGRAMS as SEED_PROGRAMS,
  TIERS as SEED_TIERS,
  REWARDS as SEED_REWARDS,
  PARTNER_OFFERS as SEED_OFFERS,
  PARTNER_INVITATIONS as SEED_INVITATIONS,
  type ProgramRecord,
  type TierRecord,
  type RewardRecord,
  type PartnerOffer,
  type PartnerInvitation,
} from '@/fixtures'

// ─── Earning Rule (not in fixtures, typed here) ──────────────────────────
export type RuleType =
  | 'purchase'
  | 'signup_bonus'
  | 'daily_login'
  | 'referral'
  | 'birthday'
  | 'first_purchase'
  | 'custom_event'

export type EarningRule = {
  id: string
  programId: string
  name: string
  type: RuleType
  status: 'Active' | 'Paused' | 'Draft'
  priority: number
  config: {
    // Purchase
    pointsPerUnit?: number
    unit?: 'currency' | 'item'
    multiplier?: number
    minAmount?: number
    // Daily login
    pointsPerLogin?: number
    streakBonus?: number
    // Referral
    referrerPoints?: number
    referredPoints?: number
    // Signup / Birthday / First Purchase
    bonusPoints?: number
    // Custom Event
    eventName?: string
    // Universal limits
    maxPointsPerTx?: number
    dailyCap?: number
  }
  startsAt?: string
  endsAt?: string
  createdAt: string
  updatedAt?: string
}

// Default seed earning rule to match the real platform data
const SEED_RULES: EarningRule[] = [
  {
    id: '66a0da7c-823f-4b6f-b9cb-bee16a8f6873',
    programId: '8b96cd0f-4f18-43ba-b82c-32e237394519',
    name: 'item_purchase',
    type: 'purchase',
    status: 'Active',
    priority: 1,
    config: {
      pointsPerUnit: 10,
      unit: 'currency',
      multiplier: 1,
      minAmount: 1,
      maxPointsPerTx: 998,
    },
    startsAt: '2026-04-15T01:59:00Z',
    endsAt: '2026-07-11T01:59:00Z',
    createdAt: '2026-04-15T08:00:00Z',
    updatedAt: '2026-04-15T10:40:23Z',
  },
]

// ─── Store ────────────────────────────────────────────────────────────────
interface EntityState {
  programs: ProgramRecord[]
  tiers: TierRecord[]
  rewards: RewardRecord[]
  rules: EarningRule[]
  offers: PartnerOffer[]
  invitations: PartnerInvitation[]

  // Creates (used by the wizard and later creation flows)
  addProgram: (p: ProgramRecord) => void
  addTier: (t: TierRecord) => void
  addReward: (r: RewardRecord) => void
  addRule: (r: EarningRule) => void
  addOffer: (o: PartnerOffer) => void

  // Updates
  updateProgram: (id: string, patch: Partial<ProgramRecord>) => void
  updateTier: (id: string, patch: Partial<TierRecord>) => void
  updateReward: (id: string, patch: Partial<RewardRecord>) => void
  updateRule: (id: string, patch: Partial<EarningRule>) => void
  updateOffer: (id: string, patch: Partial<PartnerOffer>) => void
  updateInvitation: (id: string, patch: Partial<PartnerInvitation>) => void

  // Deletes
  deleteProgram: (id: string) => void
  deleteTier: (id: string) => void
  deleteReward: (id: string) => void
  deleteRule: (id: string) => void
  deleteOffer: (id: string) => void

  // Duplicates
  duplicateProgram: (id: string) => ProgramRecord | null

  // Bulk create — used by wizard
  bulkCreate: (payload: {
    programs?: ProgramRecord[]
    tiers?: TierRecord[]
    rewards?: RewardRecord[]
    rules?: EarningRule[]
  }) => void

  // Reset actions
  resetToSeed: () => void  // restore the default fixture data
  resetToEmpty: () => void  // fresh-start state (triggers the wizard)
}

export const useEntities = create<EntityState>()(
  persist(
    (set, get) => ({
      programs: SEED_PROGRAMS,
      tiers: SEED_TIERS,
      rewards: SEED_REWARDS,
      rules: SEED_RULES,
      offers: SEED_OFFERS,
      invitations: SEED_INVITATIONS,

      addProgram: (p) => set((s) => ({ programs: [...s.programs, p] })),
      addTier: (t) => set((s) => ({ tiers: [...s.tiers, t] })),
      addReward: (r) => set((s) => ({ rewards: [...s.rewards, r] })),
      addRule: (r) => set((s) => ({ rules: [...s.rules, r] })),
      addOffer: (o) => set((s) => ({ offers: [...s.offers, o] })),

      updateProgram: (id, patch) =>
        set((s) => ({
          programs: s.programs.map((p) => (p.id === id ? { ...p, ...patch } : p)),
        })),
      updateTier: (id, patch) =>
        set((s) => ({
          tiers: s.tiers.map((t) => (t.id === id ? { ...t, ...patch } : t)),
        })),
      updateReward: (id, patch) =>
        set((s) => ({
          rewards: s.rewards.map((r) => (r.id === id ? { ...r, ...patch } : r)),
        })),
      updateRule: (id, patch) =>
        set((s) => ({
          rules: s.rules.map((r) => (r.id === id ? { ...r, ...patch } : r)),
        })),
      updateOffer: (id, patch) =>
        set((s) => ({
          offers: s.offers.map((o) => (o.id === id ? { ...o, ...patch } : o)),
        })),
      updateInvitation: (id, patch) =>
        set((s) => ({
          invitations: s.invitations.map((i) => (i.id === id ? { ...i, ...patch } : i)),
        })),

      deleteProgram: (id) =>
        set((s) => ({
          programs: s.programs.filter((p) => p.id !== id),
          rules: s.rules.filter((r) => r.programId !== id),
        })),
      deleteTier: (id) => set((s) => ({ tiers: s.tiers.filter((t) => t.id !== id) })),
      deleteReward: (id) => set((s) => ({ rewards: s.rewards.filter((r) => r.id !== id) })),
      deleteRule: (id) => set((s) => ({ rules: s.rules.filter((r) => r.id !== id) })),
      deleteOffer: (id) => set((s) => ({ offers: s.offers.filter((o) => o.id !== id) })),

      duplicateProgram: (id) => {
        const src = get().programs.find((p) => p.id === id)
        if (!src) return null
        const copy: ProgramRecord = {
          ...src,
          id: `prog-${Math.random().toString(36).slice(2, 10)}`,
          name: `${src.name} (Copy)`,
          status: 'Draft',
          createdAt: new Date().toISOString(),
        }
        set((s) => ({ programs: [...s.programs, copy] }))
        return copy
      },

      bulkCreate: (payload) =>
        set((s) => ({
          programs: [...s.programs, ...(payload.programs ?? [])],
          tiers: [...s.tiers, ...(payload.tiers ?? [])],
          rewards: [...s.rewards, ...(payload.rewards ?? [])],
          rules: [...s.rules, ...(payload.rules ?? [])],
        })),

      resetToSeed: () =>
        set({
          programs: SEED_PROGRAMS,
          tiers: SEED_TIERS,
          rewards: SEED_REWARDS,
          rules: SEED_RULES,
          offers: SEED_OFFERS,
          invitations: SEED_INVITATIONS,
        }),

      resetToEmpty: () =>
        set({
          programs: [],
          tiers: [],
          rewards: [],
          rules: [],
          offers: [],
          invitations: [],
        }),
    }),
    { name: 'loyalx.entities' }
  )
)
