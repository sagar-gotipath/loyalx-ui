import {
  ShoppingCart,
  UserPlus,
  CalendarCheck,
  Users,
  Cake,
  Package,
  Zap,
  type LucideIcon,
} from 'lucide-react'
import type { RuleType } from '@/stores/entity-store'

export interface RuleTypeDef {
  value: RuleType
  label: string
  description: string
  icon: LucideIcon
}

export const RULE_TYPE_DEFS: RuleTypeDef[] = [
  {
    value: 'purchase',
    label: 'Purchase',
    description: 'Award points based on purchase amount or items',
    icon: ShoppingCart,
  },
  {
    value: 'signup_bonus',
    label: 'Signup Bonus',
    description: 'One-time bonus for new members',
    icon: UserPlus,
  },
  {
    value: 'daily_login',
    label: 'Daily Login',
    description: 'Recurring bonus for daily logins',
    icon: CalendarCheck,
  },
  {
    value: 'referral',
    label: 'Referral',
    description: 'Reward both referrer and referred friend',
    icon: Users,
  },
  {
    value: 'birthday',
    label: 'Birthday',
    description: 'Special bonus during birthday month',
    icon: Cake,
  },
  {
    value: 'first_purchase',
    label: 'First Purchase',
    description: 'One-time bonus for first ever purchase',
    icon: Package,
  },
  {
    value: 'custom_event',
    label: 'Custom Event',
    description: 'Award points for custom tracked events',
    icon: Zap,
  },
]

export function getRuleTypeDef(type: RuleType): RuleTypeDef {
  return RULE_TYPE_DEFS.find((d) => d.value === type) ?? RULE_TYPE_DEFS[0]
}

export const USES_PURCHASE_FIELDS: Set<RuleType> = new Set(['purchase'])
export const USES_MIN_AMOUNT: Set<RuleType> = new Set(['purchase', 'first_purchase'])
export const USES_BONUS_POINTS: Set<RuleType> = new Set([
  'signup_bonus',
  'birthday',
  'first_purchase',
])
export const USES_DAILY_LOGIN: Set<RuleType> = new Set(['daily_login'])
export const USES_REFERRAL: Set<RuleType> = new Set(['referral'])
export const USES_CUSTOM_EVENT: Set<RuleType> = new Set(['custom_event'])
