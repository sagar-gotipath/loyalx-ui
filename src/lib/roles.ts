import {
  LayoutDashboard,
  Gift,
  Layers,
  Medal,
  Ticket,
  ArrowLeftRight,
  BookOpen,
  Users,
  ShoppingBag,
  Handshake,
  KeyRound,
  ScrollText,
  BarChart3,
  Settings,
  Building2,
  UserCog,
  Shield,
  FileCheck,
  Mail,
  type LucideIcon,
} from 'lucide-react'

export type Role = 'tenant' | 'platform' | 'partner'

export interface NavItem {
  label: string
  href: string
  icon: LucideIcon
}

export interface NavGroup {
  label: string
  items: NavItem[]
}

export interface RoleConfig {
  id: Role
  label: string
  description: string
  user: {
    name: string
    email: string
    initials: string
    context?: string
  }
  nav: NavGroup[]
}

// ──────────────────────────────────────────────────────────────
// Tenant Admin nav — 14 pages, 5 groups (primary focus)
// ──────────────────────────────────────────────────────────────
const tenantNav: NavGroup[] = [
  {
    label: 'Overview',
    items: [{ label: 'Dashboard', href: '/dashboard', icon: LayoutDashboard }],
  },
  {
    label: 'Loyalty',
    items: [
      { label: 'Programs', href: '/programs', icon: Gift },
      { label: 'Tiers', href: '/tiers', icon: Medal },
      { label: 'Rewards', href: '/rewards', icon: Layers },
      { label: 'Voucher Codes', href: '/voucher-codes', icon: Ticket },
    ],
  },
  {
    label: 'Operations',
    items: [
      { label: 'Redemptions', href: '/redemptions', icon: ArrowLeftRight },
      { label: 'Ledger', href: '/ledger', icon: BookOpen },
      { label: 'Users', href: '/users', icon: Users },
    ],
  },
  {
    label: 'Network',
    items: [
      { label: 'Marketplace', href: '/marketplace', icon: ShoppingBag },
      { label: 'Partnerships', href: '/partnerships', icon: Handshake },
    ],
  },
  {
    label: 'System',
    items: [
      { label: 'API Keys', href: '/api-keys', icon: KeyRound },
      { label: 'Audit Logs', href: '/audit-logs', icon: ScrollText },
      { label: 'Analytics', href: '/analytics', icon: BarChart3 },
      { label: 'Settings', href: '/settings', icon: Settings },
    ],
  },
]

// ──────────────────────────────────────────────────────────────
// Platform Admin nav (from digest)
// ──────────────────────────────────────────────────────────────
const platformNav: NavGroup[] = [
  {
    label: 'Overview',
    items: [{ label: 'Dashboard', href: '/dashboard', icon: LayoutDashboard }],
  },
  {
    label: 'Tenants',
    items: [
      { label: 'Tenants', href: '/tenants', icon: Building2 },
      { label: 'Programs', href: '/programs', icon: Gift },
    ],
  },
  {
    label: 'Marketplace',
    items: [
      { label: 'Partners', href: '/partners', icon: Handshake },
      { label: 'Offers', href: '/offers', icon: FileCheck },
    ],
  },
  {
    label: 'Operations',
    items: [
      { label: 'Redemptions', href: '/redemptions', icon: ArrowLeftRight },
      { label: 'Ledger', href: '/ledger', icon: BookOpen },
    ],
  },
  {
    label: 'Access',
    items: [
      { label: 'Admins', href: '/admins', icon: UserCog },
      { label: 'Roles & Permissions', href: '/roles', icon: Shield },
    ],
  },
  {
    label: 'System',
    items: [
      { label: 'API Keys', href: '/api-keys', icon: KeyRound },
      { label: 'Audit Logs', href: '/audit-logs', icon: ScrollText },
      { label: 'Analytics', href: '/analytics', icon: BarChart3 },
      { label: 'Settings', href: '/settings', icon: Settings },
    ],
  },
]

// ──────────────────────────────────────────────────────────────
// Partner Admin nav (best-guess from BRS; stubs for now)
// ──────────────────────────────────────────────────────────────
const partnerNav: NavGroup[] = [
  {
    label: 'Overview',
    items: [{ label: 'Dashboard', href: '/dashboard', icon: LayoutDashboard }],
  },
  {
    label: 'Catalog',
    items: [
      { label: 'Offers', href: '/offers', icon: Gift },
      { label: 'Voucher Codes', href: '/voucher-codes', icon: Ticket },
    ],
  },
  {
    label: 'Network',
    items: [
      { label: 'Partnerships', href: '/partnerships', icon: Handshake },
      { label: 'Invitations', href: '/invitations', icon: Mail },
    ],
  },
  {
    label: 'Operations',
    items: [
      { label: 'Redemptions', href: '/redemptions', icon: ArrowLeftRight },
      { label: 'Settlements', href: '/settlements', icon: BookOpen },
    ],
  },
  {
    label: 'System',
    items: [
      { label: 'API Keys', href: '/api-keys', icon: KeyRound },
      { label: 'Audit Logs', href: '/audit-logs', icon: ScrollText },
      { label: 'Analytics', href: '/analytics', icon: BarChart3 },
      { label: 'Settings', href: '/settings', icon: Settings },
    ],
  },
]

export const ROLE_CONFIGS: Record<Role, RoleConfig> = {
  tenant: {
    id: 'tenant',
    label: 'Tenant Admin',
    description: 'Brand running a loyalty program',
    user: {
      name: 'Rakib Uddin',
      email: 'rakib@loyalx.com',
      initials: 'RU',
      context: 'Rakib er Company',
    },
    nav: tenantNav,
  },
  platform: {
    id: 'platform',
    label: 'Platform Admin',
    description: 'LoyalX platform operator',
    user: {
      name: 'Platform Admin',
      email: 'platform@loyalx.com',
      initials: 'PA',
      context: 'LoyalX',
    },
    nav: platformNav,
  },
  partner: {
    id: 'partner',
    label: 'Partner',
    description: 'Reward provider in the marketplace',
    user: {
      name: 'Partner Team',
      email: 'team@bata.com',
      initials: 'PT',
      context: 'bata Bangladesh',
    },
    nav: partnerNav,
  },
}
