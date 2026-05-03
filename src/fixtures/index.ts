// ──────────────────────────────────────────────────────────────
// LoyalX Prototype Fixtures — real-looking Bangladesh data
// ──────────────────────────────────────────────────────────────

export const TENANT = {
  id: 'c5616dc2-f3b1-44e3-962e-2d02d1d4686f',
  name: 'Rakib er Company',
  slug: 'rakib-er-company',
  currency: 'BDT',
  currencySymbol: '৳',
  pointsLabel: 'Points',
}

// ─── Users ─────────────────────────────────────────────────────
export type UserRecord = {
  id: string
  externalId: string
  name: string
  email: string
  balance: number
  lifetimeEarned: number
  status: 'active' | 'inactive'
  tier?: string
  lastActivity: string
  createdAt: string
}

export const USERS: UserRecord[] = [
  {
    id: '061cf8a5-4f8c-4ab2-9e33-7c2d1f3e0001',
    externalId: 'bd36d562-ext',
    name: 'Rakib Hasan',
    email: 'rakib@galib.com',
    balance: 2694,
    lifetimeEarned: 2994,
    status: 'active',
    tier: 'Gold',
    lastActivity: '2026-04-15T08:14:00Z',
    createdAt: '2026-04-15T07:00:00Z',
  },
  {
    id: '8a2f1b67-9c4e-4d10-b8ee-1f2a3b4c0002',
    externalId: 'u-001',
    name: 'Ayesha Khan',
    email: 'ayesha.khan@gmail.com',
    balance: 1240,
    lifetimeEarned: 3450,
    status: 'active',
    tier: 'Silver',
    lastActivity: '2026-04-14T18:22:00Z',
    createdAt: '2026-03-02T11:20:00Z',
  },
  {
    id: '3f9d8c21-2a5b-4e70-9f1c-8d4e2a7b0003',
    externalId: 'u-002',
    name: 'Tanvir Rahman',
    email: 'tanvir.r@delineate.pro',
    balance: 5820,
    lifetimeEarned: 8920,
    status: 'active',
    tier: 'Platinum',
    lastActivity: '2026-04-15T10:41:00Z',
    createdAt: '2026-01-10T09:30:00Z',
  },
  {
    id: '6b4e1a93-5f8d-4c20-b3a7-9c1d4e5f0004',
    externalId: 'u-003',
    name: 'Nusrat Jahan',
    email: 'nusrat.j@outlook.com',
    balance: 420,
    lifetimeEarned: 520,
    status: 'active',
    tier: 'Basic',
    lastActivity: '2026-04-13T14:08:00Z',
    createdAt: '2026-04-01T16:45:00Z',
  },
  {
    id: '9c8f2e54-3b7a-4d91-8e2f-6a1b5c2d0005',
    externalId: 'u-004',
    name: 'Sakib Ahmed',
    email: 'sakib@bksh.bd',
    balance: 0,
    lifetimeEarned: 1800,
    status: 'inactive',
    tier: 'Basic',
    lastActivity: '2026-02-28T12:00:00Z',
    createdAt: '2025-11-12T10:15:00Z',
  },
  {
    id: '2e5b9f73-1c4d-4a80-b5f1-7e9d3a6b0006',
    externalId: 'u-005',
    name: 'Farhana Akter',
    email: 'farhana.akter@yahoo.com',
    balance: 3150,
    lifetimeEarned: 4200,
    status: 'active',
    tier: 'Gold',
    lastActivity: '2026-04-15T09:55:00Z',
    createdAt: '2026-02-18T14:30:00Z',
  },
  {
    id: '4a7c1d89-6e2f-4b50-9a3c-1d8e4f2b0007',
    externalId: 'u-006',
    name: 'Imran Chowdhury',
    email: 'imran@nagad.com.bd',
    balance: 890,
    lifetimeEarned: 1290,
    status: 'active',
    tier: 'Silver',
    lastActivity: '2026-04-12T20:15:00Z',
    createdAt: '2026-03-20T13:00:00Z',
  },
  {
    id: '7d3a6b92-8c5e-4f10-a2d4-9b1e5f3c0008',
    externalId: 'u-007',
    name: 'Mahmuda Begum',
    email: 'mahmuda.b@gmail.com',
    balance: 180,
    lifetimeEarned: 280,
    status: 'active',
    tier: 'Basic',
    lastActivity: '2026-04-11T16:30:00Z',
    createdAt: '2026-04-05T09:00:00Z',
  },
]

// ─── Redemptions ───────────────────────────────────────────────
export type RedemptionRecord = {
  id: string
  userId: string
  userName: string
  rewardName: string
  fulfillment: 'Voucher' | 'Physical' | 'Generated Code'
  pointsSpent: number
  status: 'Pending' | 'Completed' | 'Cancelled' | 'Failed'
  date: string
}

export const REDEMPTIONS: RedemptionRecord[] = [
  {
    id: 'd78c3196-1f3d-4e40-8fcc-a24e64763e54',
    userId: '061cf8a5-4f8c-4ab2-9e33-7c2d1f3e0001',
    userName: 'Rakib Hasan',
    rewardName: '20% Chorki Discount',
    fulfillment: 'Physical',
    pointsSpent: 100,
    status: 'Pending',
    date: '2026-04-15T10:41:00Z',
  },
  {
    id: '914ce337-09d4-46a0-979c-4827ccc9cdd7',
    userId: '061cf8a5-4f8c-4ab2-9e33-7c2d1f3e0001',
    userName: 'Rakib Hasan',
    rewardName: '20% Bata Discount',
    fulfillment: 'Voucher',
    pointsSpent: 100,
    status: 'Completed',
    date: '2026-04-15T09:20:00Z',
  },
  {
    id: '1ff6f234-1a5f-4d96-9606-a2a90cca6d92',
    userId: '8a2f1b67-9c4e-4d10-b8ee-1f2a3b4c0002',
    userName: 'Ayesha Khan',
    rewardName: '20% Bata Discount',
    fulfillment: 'Voucher',
    pointsSpent: 100,
    status: 'Completed',
    date: '2026-04-14T18:22:00Z',
  },
  {
    id: 'a2b5e847-6d9c-4710-95ab-3e8f2d1c6e45',
    userId: '3f9d8c21-2a5b-4e70-9f1c-8d4e2a7b0003',
    userName: 'Tanvir Rahman',
    rewardName: 'Free Chorki Subscription',
    fulfillment: 'Generated Code',
    pointsSpent: 500,
    status: 'Completed',
    date: '2026-04-14T11:05:00Z',
  },
  {
    id: 'b8c4d612-7e1a-4d60-9b82-4f7d3e2c5a91',
    userId: '2e5b9f73-1c4d-4a80-b5f1-7e9d3a6b0006',
    userName: 'Farhana Akter',
    rewardName: '20% Bata Discount',
    fulfillment: 'Voucher',
    pointsSpent: 100,
    status: 'Completed',
    date: '2026-04-13T15:40:00Z',
  },
  {
    id: 'c3e7f158-8a2b-4e80-b9c7-5e8f4a3d6b27',
    userId: '4a7c1d89-6e2f-4b50-9a3c-1d8e4f2b0007',
    userName: 'Imran Chowdhury',
    rewardName: 'Free Delivery Voucher',
    fulfillment: 'Voucher',
    pointsSpent: 50,
    status: 'Cancelled',
    date: '2026-04-12T20:15:00Z',
  },
  {
    id: 'e5a9d237-2c4f-4b20-a6d3-8e1c5f9b4a73',
    userId: '3f9d8c21-2a5b-4e70-9f1c-8d4e2a7b0003',
    userName: 'Tanvir Rahman',
    rewardName: '20% Chorki Discount',
    fulfillment: 'Physical',
    pointsSpent: 100,
    status: 'Failed',
    date: '2026-04-10T13:22:00Z',
  },
]

// ─── Ledger Entries ───────────────────────────────────────────
export type LedgerEntry = {
  id: string
  accountId: string
  accountName: string
  type: 'Earn' | 'Redeem' | 'Expire' | 'Adjust'
  event: string | null
  points: number
  balanceAfter: number
  date: string
}

export const LEDGER: LedgerEntry[] = [
  { id: 'e554420e-1a2b-4c3d', accountId: '061cf8a5', accountName: 'Rakib Hasan', type: 'Redeem', event: null, points: -100, balanceAfter: 2694, date: '2026-04-15T10:41:00Z' },
  { id: 'e85d3a66-4e5f-6a7b', accountId: '061cf8a5', accountName: 'Rakib Hasan', type: 'Redeem', event: null, points: -100, balanceAfter: 2794, date: '2026-04-15T09:20:00Z' },
  { id: 'd71975b4-8c9d-0e1f', accountId: '061cf8a5', accountName: 'Rakib Hasan', type: 'Redeem', event: null, points: -100, balanceAfter: 2894, date: '2026-04-15T09:15:00Z' },
  { id: 'b400ffb8-2a3b-4c5d', accountId: '061cf8a5', accountName: 'Rakib Hasan', type: 'Earn', event: 'item_purchase', points: 998, balanceAfter: 2994, date: '2026-04-15T08:14:00Z' },
  { id: '11d94226-6e7f-8a9b', accountId: '061cf8a5', accountName: 'Rakib Hasan', type: 'Earn', event: 'item_purchase', points: 998, balanceAfter: 1996, date: '2026-04-15T07:45:00Z' },
  { id: '6b74e7d3-0c1d-2e3f', accountId: '061cf8a5', accountName: 'Rakib Hasan', type: 'Earn', event: 'item_purchase', points: 998, balanceAfter: 998, date: '2026-04-15T07:00:00Z' },
  { id: 'f239a17c-4a5b-6c7d', accountId: '3f9d8c21', accountName: 'Tanvir Rahman', type: 'Earn', event: 'item_purchase', points: 500, balanceAfter: 5820, date: '2026-04-15T10:30:00Z' },
  { id: 'a821b356-8e9f-0a1b', accountId: '3f9d8c21', accountName: 'Tanvir Rahman', type: 'Redeem', event: null, points: -500, balanceAfter: 5320, date: '2026-04-14T11:05:00Z' },
  { id: 'c4e78219-2c3d-4e5f', accountId: '8a2f1b67', accountName: 'Ayesha Khan', type: 'Redeem', event: null, points: -100, balanceAfter: 1240, date: '2026-04-14T18:22:00Z' },
  { id: 'd59f28a1-6a7b-8c9d', accountId: '2e5b9f73', accountName: 'Farhana Akter', type: 'Earn', event: 'item_purchase', points: 450, balanceAfter: 3150, date: '2026-04-15T09:55:00Z' },
  { id: 'e6a39b52-0c1d-2e3f', accountId: '9c8f2e54', accountName: 'Sakib Ahmed', type: 'Expire', event: null, points: -300, balanceAfter: 0, date: '2026-04-01T00:00:00Z' },
  { id: 'b3d7c945-4e5f-6a7b', accountId: '061cf8a5', accountName: 'Rakib Hasan', type: 'Adjust', event: 'admin_adjustment', points: 200, balanceAfter: 2694, date: '2026-04-09T14:20:00Z' },
]

// ─── Audit Logs ───────────────────────────────────────────────
export type AuditEntry = {
  id: string
  actor: string | null
  action: string
  entity: string
  status: 'Success' | 'Failed'
  ip: string
  browser: string
  timestamp: string
}

export const AUDIT_LOGS: AuditEntry[] = [
  { id: 'log-001', actor: null, action: 'create_redemption', entity: 'Redemption', status: 'Failed', ip: '113.11.27.87', browser: 'Chrome', timestamp: '2026-04-15T10:42:00Z' },
  { id: 'log-002', actor: 'rakib@loyalx.com', action: 'publish_reward', entity: 'Reward', status: 'Success', ip: '113.11.27.87', browser: 'Chrome', timestamp: '2026-04-15T10:30:00Z' },
  { id: 'log-003', actor: 'platform@loyalx.com', action: 'create_reward', entity: 'Reward', status: 'Success', ip: '103.25.204.12', browser: 'Chrome', timestamp: '2026-04-15T10:15:00Z' },
  { id: 'log-004', actor: 'rakib@loyalx.com', action: 'approve_partnership', entity: 'Partnership', status: 'Success', ip: '113.11.27.87', browser: 'Chrome', timestamp: '2026-04-15T09:50:00Z' },
  { id: 'log-005', actor: null, action: 'create_redemption', entity: 'Redemption', status: 'Success', ip: '113.11.27.87', browser: 'Chrome', timestamp: '2026-04-15T09:20:00Z' },
  { id: 'log-006', actor: null, action: 'create_redemption', entity: 'Redemption', status: 'Success', ip: '113.11.27.87', browser: 'Chrome', timestamp: '2026-04-15T09:15:00Z' },
  { id: 'log-007', actor: null, action: 'ingest_event', entity: 'Event', status: 'Success', ip: '113.11.27.87', browser: 'Chrome', timestamp: '2026-04-15T08:14:00Z' },
  { id: 'log-008', actor: 'rakib@loyalx.com', action: 'update_program', entity: 'Program', status: 'Success', ip: '113.11.27.87', browser: 'Safari', timestamp: '2026-04-15T07:30:00Z' },
  { id: 'log-009', actor: 'rakib@loyalx.com', action: 'create_tier', entity: 'Tier', status: 'Success', ip: '113.11.27.87', browser: 'Chrome', timestamp: '2026-04-15T07:15:00Z' },
  { id: 'log-010', actor: 'rakib@loyalx.com', action: 'create_program', entity: 'Program', status: 'Success', ip: '113.11.27.87', browser: 'Chrome', timestamp: '2026-04-15T07:00:00Z' },
]

// ─── API Keys ─────────────────────────────────────────────────
export type ApiKey = {
  id: string
  name: string
  prefix: string
  scopes: string[]
  status: 'Active' | 'Revoked'
  lastUsed: string | null
  expires: string
  createdAt: string
}

export const API_KEYS: ApiKey[] = [
  {
    id: 'key-001',
    name: 'default',
    prefix: 'lxsk_v1.xWFtwvOxROOW',
    scopes: ['loyalty:read', 'loyalty:write', 'events:write', 'webhooks:manage', 'redemptions:create'],
    status: 'Active',
    lastUsed: null,
    expires: '2026-07-11T00:00:00Z',
    createdAt: '2026-04-15T07:00:00Z',
  },
  {
    id: 'key-002',
    name: 'mobile-app-readonly',
    prefix: 'lxsk_v1.ayK9nZm4Pq2T',
    scopes: ['loyalty:read', 'events:read'],
    status: 'Active',
    lastUsed: '2026-04-15T10:15:00Z',
    expires: '2026-10-01T00:00:00Z',
    createdAt: '2026-03-20T11:00:00Z',
  },
  {
    id: 'key-003',
    name: 'pos-integration',
    prefix: 'lxsk_v1.bRm7yH3vKw8A',
    scopes: ['events:write', 'redemptions:create'],
    status: 'Revoked',
    lastUsed: '2026-02-28T14:22:00Z',
    expires: '2026-06-30T00:00:00Z',
    createdAt: '2026-01-15T09:00:00Z',
  },
]

// ─── Voucher Codes ────────────────────────────────────────────
export type VoucherCode = {
  id: string
  code: string
  rewardName: string
  status: 'Available' | 'Assigned' | 'Redeemed' | 'Expired'
  assignedTo: string | null
  assignedAt: string | null
  createdAt: string
}

export const VOUCHER_CODES: VoucherCode[] = [
  { id: 'vc-001', code: 'BATA-20-8FJK9P', rewardName: '20% Bata Discount', status: 'Redeemed', assignedTo: 'Rakib Hasan', assignedAt: '2026-04-15T09:20:00Z', createdAt: '2026-04-01T10:00:00Z' },
  { id: 'vc-002', code: 'BATA-20-MN3QR7', rewardName: '20% Bata Discount', status: 'Redeemed', assignedTo: 'Ayesha Khan', assignedAt: '2026-04-14T18:22:00Z', createdAt: '2026-04-01T10:00:00Z' },
  { id: 'vc-003', code: 'BATA-20-X4BC1Z', rewardName: '20% Bata Discount', status: 'Redeemed', assignedTo: 'Farhana Akter', assignedAt: '2026-04-13T15:40:00Z', createdAt: '2026-04-01T10:00:00Z' },
  { id: 'vc-004', code: 'BATA-20-TK7LM2', rewardName: '20% Bata Discount', status: 'Available', assignedTo: null, assignedAt: null, createdAt: '2026-04-01T10:00:00Z' },
  { id: 'vc-005', code: 'BATA-20-PQ5WE9', rewardName: '20% Bata Discount', status: 'Available', assignedTo: null, assignedAt: null, createdAt: '2026-04-01T10:00:00Z' },
  { id: 'vc-006', code: 'BATA-20-ZC8NJ3', rewardName: '20% Bata Discount', status: 'Available', assignedTo: null, assignedAt: null, createdAt: '2026-04-01T10:00:00Z' },
  { id: 'vc-007', code: 'DLV-FREE-4H2QP', rewardName: 'Free Delivery Voucher', status: 'Expired', assignedTo: null, assignedAt: null, createdAt: '2026-01-10T10:00:00Z' },
  { id: 'vc-008', code: 'DLV-FREE-R8KT5', rewardName: 'Free Delivery Voucher', status: 'Available', assignedTo: null, assignedAt: null, createdAt: '2026-03-01T10:00:00Z' },
]

// ─── Partnerships ─────────────────────────────────────────────
export type Partnership = {
  id: string
  partnerName: string
  partnerType: string
  commission: string
  billingCycle: 'Monthly' | 'Quarterly' | 'Weekly'
  status: 'Approved' | 'Pending' | 'Rejected'
  createdAt: string
}

export const PARTNERSHIPS: Partnership[] = [
  { id: 'p-001', partnerName: 'bata Bangladesh', partnerType: 'Retail', commission: '10%', billingCycle: 'Monthly', status: 'Approved', createdAt: '2026-04-10T09:00:00Z' },
  { id: 'p-002', partnerName: 'Chorki', partnerType: 'Entertainment', commission: '15%', billingCycle: 'Monthly', status: 'Pending', createdAt: '2026-04-14T11:00:00Z' },
  { id: 'p-003', partnerName: 'bKash', partnerType: 'Financial', commission: '5%', billingCycle: 'Weekly', status: 'Pending', createdAt: '2026-04-13T14:30:00Z' },
]

// ─── Marketplace Offers ───────────────────────────────────────
export type MarketplaceOffer = {
  id: string
  partnerId: string
  partnerName: string
  partnerType: string
  offerName: string
  category: string
  pointsCost: number
  commission: string
  commissionPercent: number
  rating: number
  fulfillment: 'Voucher' | 'Generated Code' | 'Physical'
  shortDescription: string
  description: string
  redemptionRules: string[]
  terms: string
  validityDays: number
  minSpend?: number
  maxRedemptionsPerUser?: number
  locations?: string[]
  activeTenantsCount: number
  avgRedemptionRate: number
  brandColor: string
  imageUrl?: string
}

export const MARKETPLACE_OFFERS: MarketplaceOffer[] = [
  {
    id: 'mo-001',
    partnerId: 'prt-chorki',
    partnerName: 'Chorki',
    partnerType: 'Entertainment streaming',
    offerName: '1-Month Chorki Premium',
    category: 'Entertainment',
    pointsCost: 2500,
    commission: '15%',
    commissionPercent: 15,
    rating: 4.8,
    fulfillment: 'Generated Code',
    shortDescription: 'Free 1-month Chorki Premium subscription with full catalogue access.',
    description:
      'A redeemable code that grants the customer 30 days of Chorki Premium access — including original Bangladeshi web series, films, and live TV. New and returning users both eligible.',
    redemptionRules: [
      'Code activates on first use and expires 30 days later',
      'One redemption per customer per quarter',
      'Cannot be combined with other Chorki promotions',
    ],
    terms:
      'Customer must have a Chorki account in good standing. Code is non-transferable. Chorki reserves the right to revoke fraudulent redemptions.',
    validityDays: 60,
    maxRedemptionsPerUser: 1,
    activeTenantsCount: 12,
    avgRedemptionRate: 0.34,
    brandColor: '#FF3B5C',
  },
  {
    id: 'mo-002',
    partnerId: 'prt-bkash',
    partnerName: 'bKash',
    partnerType: 'Mobile financial services',
    offerName: '৳100 bKash Cashback',
    category: 'Financial',
    pointsCost: 1000,
    commission: '5%',
    commissionPercent: 5,
    rating: 4.9,
    fulfillment: 'Generated Code',
    shortDescription: 'Instant ৳100 cashback to the customer\'s bKash wallet.',
    description:
      '৳100 is credited directly to the customer\'s bKash wallet within 24 hours of redemption. Most-requested reward type for Bangladesh tenants.',
    redemptionRules: [
      'Customer must provide a verified bKash mobile number',
      'Cashback delivered within 24 hours',
      'One redemption per customer per month',
    ],
    terms:
      'Subject to bKash KYC verification. bKash retains the right to deny payouts on suspected fraudulent accounts.',
    validityDays: 30,
    maxRedemptionsPerUser: 1,
    activeTenantsCount: 47,
    avgRedemptionRate: 0.71,
    brandColor: '#E2136E',
  },
  {
    id: 'mo-003',
    partnerId: 'prt-daraz',
    partnerName: 'Daraz',
    partnerType: 'E-commerce marketplace',
    offerName: '10% Off Voucher',
    category: 'Shopping',
    pointsCost: 500,
    commission: '8%',
    commissionPercent: 8,
    rating: 4.5,
    fulfillment: 'Voucher',
    shortDescription: '10% off any order on Daraz, capped at ৳500.',
    description:
      'A single-use voucher that gives 10% off any Daraz order, with a maximum discount of ৳500. Works on most categories except gold, mobiles, and fast-moving consumer goods.',
    redemptionRules: [
      'Minimum order value ৳1,000',
      'Maximum discount ৳500',
      'Excludes gold, mobile phones, and FMCG categories',
    ],
    terms:
      'Voucher valid for 30 days. Single use. Cannot be combined with seller coupons. Daraz Bangladesh terms apply.',
    validityDays: 30,
    minSpend: 1000,
    maxRedemptionsPerUser: 2,
    activeTenantsCount: 28,
    avgRedemptionRate: 0.52,
    brandColor: '#F85606',
  },
  {
    id: 'mo-004',
    partnerId: 'prt-foodpanda',
    partnerName: 'Foodpanda',
    partnerType: 'Food delivery',
    offerName: 'Free Delivery × 3',
    category: 'Food & Beverage',
    pointsCost: 750,
    commission: '12%',
    commissionPercent: 12,
    rating: 4.7,
    fulfillment: 'Voucher',
    shortDescription: 'Three free delivery vouchers, valid across all Foodpanda restaurants.',
    description:
      'Bundle of 3 single-use free-delivery vouchers. Each voucher covers up to ৳60 in delivery fees on any restaurant order in Dhaka, Chittagong, Sylhet, and Khulna.',
    redemptionRules: [
      'Each voucher covers up to ৳60 in delivery fees',
      'Restaurant order only — not pandamart or pandago',
      'Vouchers expire 45 days after issuance',
    ],
    terms:
      'Customer must use the same Foodpanda account that received the voucher. Foodpanda Bangladesh terms apply.',
    validityDays: 45,
    locations: ['Dhaka', 'Chittagong', 'Sylhet', 'Khulna'],
    activeTenantsCount: 19,
    avgRedemptionRate: 0.63,
    brandColor: '#D70F64',
  },
  {
    id: 'mo-005',
    partnerId: 'prt-pathao',
    partnerName: 'Pathao',
    partnerType: 'Ride-sharing & logistics',
    offerName: '50% Off Ride',
    category: 'Transport',
    pointsCost: 400,
    commission: '10%',
    commissionPercent: 10,
    rating: 4.6,
    fulfillment: 'Generated Code',
    shortDescription: '50% off one Pathao ride, capped at ৳150.',
    description:
      'Single-use promo code for 50% off a Pathao Bike or Car ride, with a maximum discount of ৳150. Available in Dhaka and Chittagong only.',
    redemptionRules: [
      'Maximum discount ৳150',
      'Valid on Bike and Car rides only',
      'Cannot be combined with surge pricing discounts',
    ],
    terms:
      'Valid 14 days from issuance. Single use per customer. Pathao terms and conditions apply.',
    validityDays: 14,
    locations: ['Dhaka', 'Chittagong'],
    activeTenantsCount: 22,
    avgRedemptionRate: 0.58,
    brandColor: '#00A651',
  },
  {
    id: 'mo-006',
    partnerId: 'prt-bata',
    partnerName: 'bata Bangladesh',
    partnerType: 'Footwear retail',
    offerName: '20% Bata Discount',
    category: 'Shopping',
    pointsCost: 100,
    commission: '10%',
    commissionPercent: 10,
    rating: 4.6,
    fulfillment: 'Voucher',
    shortDescription: 'Flat 20% off at any Bata retail outlet in Bangladesh.',
    description:
      'Voucher giving 20% off any in-store purchase at Bata Bangladesh outlets. Valid for 30 days from redemption.',
    redemptionRules: [
      'In-store redemption only',
      'One per customer per visit',
      'Not combinable with other Bata promotions',
    ],
    terms:
      'Show the voucher at checkout. Valid at all Bata retail outlets in Bangladesh. Bata reserves the right to refuse vouchers presented after expiry.',
    validityDays: 30,
    locations: ['Bangladesh nationwide'],
    activeTenantsCount: 8,
    avgRedemptionRate: 0.41,
    brandColor: '#D52B1E',
  },
]

// ─── Marketplace Requests (tenant → partner) ───────────────────────────
export type MarketplaceRequestStatus =
  | 'Pending'
  | 'Approved'
  | 'Rejected'
  | 'Cancelled'
  | 'Expired'

// Snapshot of tenant info attached to a request so partner has everything
// needed to validate without leaving the page.
export type TenantSnapshot = {
  legalName: string
  tradeName: string
  category: string
  country: string
  city: string
  website?: string
  contactName: string
  contactEmail: string
  contactPhone: string
  yearEstablished: number
  // KYC
  kycStatus: 'Verified' | 'Pending' | 'Unverified'
  kycVerifiedAt?: string
  kycVerifiedBy?: string
  kycDocuments: { label: string; verified: boolean }[]
  businessRegistrationNo?: string
  tinNumber?: string
  // Audience
  totalMembers: number
  monthlyActiveMembers: number
  tierBreakdown: { tier: string; members: number }[]
  avgMonthlyRedemptions: number
  // Trust signals
  loyalxTenureMonths: number
  activeRewardsCount: number
  activePartnersCount: number
  successfulRedemptionRate: number // 0-1
  disputeRate: number // 0-1
  trustScore: number // 0-100
  // Compliance flags
  agreedToPartnerTerms: boolean
  pdpaCompliant: boolean
}

export type MarketplaceRequest = {
  id: string
  offerId: string
  tenantId: string
  tenantName: string
  proposedLaunchDate?: string
  proposedVisibility: 'all' | 'tier'
  proposedTierIds?: string[]
  expectedMonthlyVolume?: number
  message?: string
  tenantSnapshot: TenantSnapshot
  status: MarketplaceRequestStatus
  createdAt: string
  respondedAt?: string
  partnerNote?: string
  approvedRewardId?: string
}

// Default tenant snapshot used when a request is created in this prototype
export const DEFAULT_TENANT_SNAPSHOT: TenantSnapshot = {
  legalName: 'Rakib Trading Pvt. Ltd.',
  tradeName: 'Rakib er Company',
  category: 'Retail · Fashion & Lifestyle',
  country: 'Bangladesh',
  city: 'Dhaka',
  website: 'https://rakib.com.bd',
  contactName: 'Rakib Uddin',
  contactEmail: 'rakib@loyalx.com',
  contactPhone: '+880 1711 234 567',
  yearEstablished: 2019,
  kycStatus: 'Verified',
  kycVerifiedAt: '2026-04-15T07:00:00Z',
  kycVerifiedBy: 'LoyalX Compliance Team',
  kycDocuments: [
    { label: 'Trade License (DSCC)', verified: true },
    { label: 'TIN Certificate', verified: true },
    { label: 'NID — Authorised signatory', verified: true },
    { label: 'Bank account verification', verified: true },
  ],
  businessRegistrationNo: 'DSCC-1198-2019',
  tinNumber: '7458-2913-4501',
  totalMembers: 4820,
  monthlyActiveMembers: 1284,
  tierBreakdown: [
    { tier: 'Basic', members: 2940 },
    { tier: 'Silver', members: 1180 },
    { tier: 'Gold', members: 580 },
    { tier: 'Platinum', members: 120 },
  ],
  avgMonthlyRedemptions: 312,
  loyalxTenureMonths: 14,
  activeRewardsCount: 8,
  activePartnersCount: 3,
  successfulRedemptionRate: 0.94,
  disputeRate: 0.012,
  trustScore: 87,
  agreedToPartnerTerms: true,
  pdpaCompliant: true,
}

const ALT_TENANT_SNAPSHOT: TenantSnapshot = {
  ...DEFAULT_TENANT_SNAPSHOT,
  legalName: 'Nusratech Solutions Ltd.',
  tradeName: 'Nusratech',
  category: 'Technology · SaaS',
  city: 'Chittagong',
  website: 'https://nusratech.io',
  contactName: 'Nusrat Jahan',
  contactEmail: 'nusrat@nusratech.io',
  contactPhone: '+880 1819 998 422',
  yearEstablished: 2022,
  kycStatus: 'Pending',
  kycVerifiedAt: undefined,
  kycVerifiedBy: undefined,
  kycDocuments: [
    { label: 'Trade License', verified: true },
    { label: 'TIN Certificate', verified: true },
    { label: 'NID — Authorised signatory', verified: false },
    { label: 'Bank account verification', verified: false },
  ],
  totalMembers: 5120,
  monthlyActiveMembers: 980,
  tierBreakdown: [
    { tier: 'Basic', members: 4200 },
    { tier: 'Silver', members: 720 },
    { tier: 'Gold', members: 200 },
  ],
  avgMonthlyRedemptions: 145,
  loyalxTenureMonths: 4,
  activeRewardsCount: 3,
  activePartnersCount: 1,
  successfulRedemptionRate: 0.88,
  disputeRate: 0.04,
  trustScore: 62,
}

export const MARKETPLACE_REQUESTS: MarketplaceRequest[] = [
  {
    id: 'mr-001',
    offerId: 'mo-001',
    tenantId: 'c5616dc2-f3b1-44e3-962e-2d02d1d4686f',
    tenantName: 'Rakib er Company',
    proposedLaunchDate: '2026-05-10',
    proposedVisibility: 'all',
    expectedMonthlyVolume: 80,
    message: 'Our Gold and Platinum members keep asking for streaming rewards.',
    tenantSnapshot: DEFAULT_TENANT_SNAPSHOT,
    status: 'Pending',
    createdAt: '2026-04-28T11:20:00Z',
  },
  {
    id: 'mr-002',
    offerId: 'mo-005',
    tenantId: 'c5616dc2-f3b1-44e3-962e-2d02d1d4686f',
    tenantName: 'Rakib er Company',
    proposedVisibility: 'tier',
    proposedTierIds: ['t-002', 't-003', 't-004'],
    expectedMonthlyVolume: 50,
    tenantSnapshot: DEFAULT_TENANT_SNAPSHOT,
    status: 'Approved',
    createdAt: '2026-04-15T09:50:00Z',
    respondedAt: '2026-04-16T14:10:00Z',
    partnerNote: 'Glad to partner — please launch within 30 days.',
    approvedRewardId: 'r-pathao-001',
  },
  {
    id: 'mr-003',
    offerId: 'mo-003',
    tenantId: 'tenant-nusratech',
    tenantName: 'Nusratech',
    proposedVisibility: 'all',
    expectedMonthlyVolume: 200,
    message: 'We want to launch this for our annual subscriber drive.',
    tenantSnapshot: ALT_TENANT_SNAPSHOT,
    status: 'Pending',
    createdAt: '2026-04-26T14:30:00Z',
  },
  {
    id: 'mr-004',
    offerId: 'mo-003',
    tenantId: 'c5616dc2-f3b1-44e3-962e-2d02d1d4686f',
    tenantName: 'Rakib er Company',
    proposedVisibility: 'all',
    tenantSnapshot: DEFAULT_TENANT_SNAPSHOT,
    status: 'Rejected',
    createdAt: '2026-04-08T10:00:00Z',
    respondedAt: '2026-04-10T09:30:00Z',
    partnerNote:
      'We are at capacity for Q2 partnerships. Please re-apply in July when our next cycle opens.',
  },
]

// ═══════════════════════════════════════════════════════════════
// PARTNER ADMIN FIXTURES — viewed as "bata Bangladesh"
// ═══════════════════════════════════════════════════════════════

export const PARTNER = {
  id: 'prt-bata',
  name: 'bata Bangladesh',
  slug: 'bata-bangladesh',
  category: 'Retail',
  logoUrl: '',
  email: 'team@bata.com',
  website: 'https://bata.com.bd',
  description: 'Footwear retailer with 100+ stores across Bangladesh.',
}

// ─── Partner Offers (what this partner lists in the marketplace) ──
export type OfferStatus = 'Draft' | 'Under Review' | 'Approved' | 'Rejected' | 'Archived'
export type OfferFulfillment = 'Voucher' | 'Generated Code' | 'Physical'

export type PartnerOffer = {
  id: string
  name: string
  description: string
  category: string
  basePointsCost: number
  commissionPercent: number
  fulfillment: OfferFulfillment
  status: OfferStatus
  rating?: number
  imageUrl?: string
  termsAndConditions?: string
  createdAt: string
  updatedAt?: string
  reviewNote?: string
}

export const PARTNER_OFFERS: PartnerOffer[] = [
  {
    id: 'offer-bata-001',
    name: '20% Bata Discount',
    description: 'Flat 20% off at any Bata store. Valid for 30 days after redemption.',
    category: 'Shopping & Retail',
    basePointsCost: 100,
    commissionPercent: 10,
    fulfillment: 'Voucher',
    status: 'Approved',
    rating: 4.6,
    termsAndConditions: 'One per customer per visit. Not combinable with other offers. Valid at all Bata retail outlets in Bangladesh.',
    createdAt: '2026-03-15T09:00:00Z',
    updatedAt: '2026-04-02T14:20:00Z',
  },
  {
    id: 'offer-bata-002',
    name: 'Bata Kids Shoes — 30% Off',
    description: 'Save 30% on any kids shoes in the catalog.',
    category: 'Shopping & Retail',
    basePointsCost: 250,
    commissionPercent: 12,
    fulfillment: 'Voucher',
    status: 'Under Review',
    createdAt: '2026-04-12T11:30:00Z',
    updatedAt: '2026-04-12T11:30:00Z',
  },
  {
    id: 'offer-bata-003',
    name: 'Free Bata Socks Pair',
    description: 'Redeem for a free pair of Bata cotton socks with any purchase over ৳1,000.',
    category: 'Shopping & Retail',
    basePointsCost: 50,
    commissionPercent: 8,
    fulfillment: 'Physical',
    status: 'Draft',
    createdAt: '2026-04-14T16:45:00Z',
  },
  {
    id: 'offer-bata-004',
    name: 'Buy 1 Get 1 — Formal Shoes',
    description: 'Purchase any formal shoe and get another pair free.',
    category: 'Shopping & Retail',
    basePointsCost: 1500,
    commissionPercent: 15,
    fulfillment: 'Voucher',
    status: 'Rejected',
    reviewNote:
      'The offer language implies an unlimited discount. Please clarify eligible formal shoe categories and any price caps.',
    createdAt: '2026-03-28T10:15:00Z',
    updatedAt: '2026-03-30T09:00:00Z',
  },
]

// ─── Partner-side Partnerships (tenants that import this partner's offers) ──
export type PartnerPartnership = {
  id: string
  tenantName: string
  tenantCategory: string
  offersImportedCount: number
  totalRedemptions: number
  commissionPercent: number
  status: 'Active' | 'Paused' | 'Ended'
  startedAt: string
}

export const PARTNER_PARTNERSHIPS: PartnerPartnership[] = [
  {
    id: 'pp-001',
    tenantName: 'Rakib er Company',
    tenantCategory: 'Retail',
    offersImportedCount: 1,
    totalRedemptions: 24,
    commissionPercent: 10,
    status: 'Active',
    startedAt: '2026-04-10T09:00:00Z',
  },
  {
    id: 'pp-002',
    tenantName: 'Delineate Pro',
    tenantCategory: 'Services',
    offersImportedCount: 2,
    totalRedemptions: 8,
    commissionPercent: 10,
    status: 'Active',
    startedAt: '2026-03-22T14:15:00Z',
  },
  {
    id: 'pp-003',
    tenantName: 'Gotipath',
    tenantCategory: 'Technology',
    offersImportedCount: 1,
    totalRedemptions: 0,
    commissionPercent: 12,
    status: 'Paused',
    startedAt: '2026-02-05T11:00:00Z',
  },
]

// ─── Invitations (tenants inviting this partner) ──
export type PartnerInvitation = {
  id: string
  tenantName: string
  tenantCategory: string
  interestedOfferId?: string
  proposedCommission: number
  message?: string
  status: 'Pending' | 'Accepted' | 'Declined'
  receivedAt: string
}

export const PARTNER_INVITATIONS: PartnerInvitation[] = [
  {
    id: 'inv-001',
    tenantName: 'Nusratech',
    tenantCategory: 'Technology',
    interestedOfferId: 'offer-bata-001',
    proposedCommission: 10,
    message: "We'd like to offer your 20% discount to our 5,000+ members.",
    status: 'Pending',
    receivedAt: '2026-04-14T18:20:00Z',
  },
  {
    id: 'inv-002',
    tenantName: 'BD Fashion Hub',
    tenantCategory: 'Retail',
    proposedCommission: 15,
    message: 'Interested in exclusive kids shoes offers for our family-focused program.',
    status: 'Pending',
    receivedAt: '2026-04-13T10:45:00Z',
  },
  {
    id: 'inv-003',
    tenantName: 'Daraz',
    tenantCategory: 'Shopping',
    interestedOfferId: 'offer-bata-001',
    proposedCommission: 8,
    status: 'Declined',
    receivedAt: '2026-04-05T09:30:00Z',
  },
]

// ─── Settlements ──
export type SettlementStatus = 'Pending' | 'Paid' | 'Disputed'

export type Settlement = {
  id: string
  cycleLabel: string // "Mar 2026", "Apr 2026"
  tenantName: string
  redemptionsCount: number
  grossAmount: number // BDT
  commissionAmount: number // BDT
  status: SettlementStatus
  paidAt?: string
  expectedAt: string
}

export const SETTLEMENTS: Settlement[] = [
  {
    id: 'stl-001',
    cycleLabel: 'Apr 2026',
    tenantName: 'Rakib er Company',
    redemptionsCount: 24,
    grossAmount: 24000,
    commissionAmount: 2400,
    status: 'Pending',
    expectedAt: '2026-05-05T00:00:00Z',
  },
  {
    id: 'stl-002',
    cycleLabel: 'Apr 2026',
    tenantName: 'Delineate Pro',
    redemptionsCount: 8,
    grossAmount: 8000,
    commissionAmount: 800,
    status: 'Pending',
    expectedAt: '2026-05-05T00:00:00Z',
  },
  {
    id: 'stl-003',
    cycleLabel: 'Mar 2026',
    tenantName: 'Rakib er Company',
    redemptionsCount: 18,
    grossAmount: 18000,
    commissionAmount: 1800,
    status: 'Paid',
    paidAt: '2026-04-05T11:00:00Z',
    expectedAt: '2026-04-05T00:00:00Z',
  },
  {
    id: 'stl-004',
    cycleLabel: 'Mar 2026',
    tenantName: 'Delineate Pro',
    redemptionsCount: 12,
    grossAmount: 12500,
    commissionAmount: 1250,
    status: 'Paid',
    paidAt: '2026-04-05T11:00:00Z',
    expectedAt: '2026-04-05T00:00:00Z',
  },
  {
    id: 'stl-005',
    cycleLabel: 'Feb 2026',
    tenantName: 'Rakib er Company',
    redemptionsCount: 5,
    grossAmount: 5200,
    commissionAmount: 520,
    status: 'Disputed',
    expectedAt: '2026-03-05T00:00:00Z',
  },
]

// ─── Dashboard chart data (30-day points activity) ────────────
export const POINTS_ACTIVITY_30D = Array.from({ length: 30 }, (_, i) => {
  const day = i + 1
  const base = 300 + Math.sin(day / 4) * 200
  const noise = Math.random() * 150
  const earned = Math.round(Math.max(0, base + noise))
  const redeemed = Math.round(earned * (0.2 + Math.random() * 0.15))
  return {
    day: `Mar ${day}`,
    earned,
    redeemed,
  }
})

// ─── Programs ─────────────────────────────────────────────────
export type ProgramRecord = {
  id: string
  name: string
  type: string
  status: 'Active' | 'Draft' | 'Paused' | 'Archived'
  createdAt: string
  // Extended fields (Phase 5 creation flow)
  slug?: string
  description?: string
  pointsLabel?: string
  currencySymbol?: string
  startDate?: string
  endDate?: string
  updatedAt?: string
  createdBy?: { name: string; email: string }
}

export const PROGRAMS: ProgramRecord[] = [
  {
    id: '8b96cd0f-4f18-43ba-b82c-32e237394519',
    name: 'Rekib er Program',
    type: 'Loyalty',
    status: 'Active',
    createdAt: '2026-04-15T07:00:00Z',
    slug: 'rekib-er-program',
    description: 'Standard loyalty program for regular customers',
    pointsLabel: 'Points',
    currencySymbol: '৳',
    endDate: '2026-04-14T00:00:00Z', // intentionally expired for the warning demo
    updatedAt: '2026-04-15T10:00:00Z',
    createdBy: { name: 'Rakib Uddin', email: 'rakib@loyalx.com' },
  },
]

// ─── Rewards ──────────────────────────────────────────────────
export type RewardFulfillment = 'Voucher' | 'Physical' | 'Generated Code'
export type RewardType = 'single' | 'bundle'
export type RewardSource = 'self' | 'partner'
export type PricingType = 'fixed' | 'dynamic'
export type RedemptionPeriod = 'day' | 'week' | 'month' | 'lifetime'

export type RewardRecord = {
  id: string
  name: string
  type: RewardFulfillment // Fulfillment type (legacy field name kept for compat)
  pointsCost: number
  stock: number | null // null = unlimited
  status: 'Published' | 'Draft' | 'Archived'
  createdAt: string
  // Extended fields (Phase 5 creation flow)
  description?: string
  imageUrl?: string
  category?: string
  rewardType?: RewardType
  bundleItemIds?: string[]
  source?: RewardSource
  partnerId?: string
  pricingType?: PricingType
  tierPricing?: Record<string, number> // tierId -> pointsCost
  redemptionLimit?: { count: number; period: RedemptionPeriod }
  availableTierIds?: string[] // empty/undefined = all tiers
  sku?: string
  startDate?: string
  endDate?: string
  termsAndConditions?: string
  updatedAt?: string
}

// Mock partners for the partner-source selection
export const MOCK_PARTNERS = [
  { id: 'prt-chorki', name: 'Chorki', category: 'Entertainment' },
  { id: 'prt-bkash', name: 'bKash', category: 'Financial' },
  { id: 'prt-bata', name: 'bata Bangladesh', category: 'Retail' },
  { id: 'prt-daraz', name: 'Daraz', category: 'Shopping' },
  { id: 'prt-foodpanda', name: 'Foodpanda', category: 'Food & Beverage' },
  { id: 'prt-pathao', name: 'Pathao', category: 'Transport' },
] as const

export const REWARD_CATEGORIES = [
  'Food & Beverage',
  'Shopping & Retail',
  'Travel & Hotels',
  'Entertainment',
  'Electronics',
  'Health & Beauty',
  'Services',
  'Transport',
  'Other',
] as const

export const REWARDS: RewardRecord[] = [
  {
    id: 'r-001',
    name: '20% Bata Discount',
    type: 'Voucher',
    pointsCost: 100,
    stock: 10,
    status: 'Published',
    createdAt: '2026-04-15T10:15:00Z',
    description: 'Get 20% off your next purchase at any Bata store in Bangladesh.',
    category: 'Shopping & Retail',
    rewardType: 'single',
    source: 'partner',
    partnerId: 'prt-bata',
    pricingType: 'fixed',
    sku: 'RWD-BATA-001',
    termsAndConditions: 'Valid for 30 days after redemption. One per customer per visit. Not combinable with other offers.',
  },
  {
    id: 'r-002',
    name: '20% Chorki Discount',
    type: 'Physical',
    pointsCost: 100,
    stock: 7,
    status: 'Published',
    createdAt: '2026-04-15T10:00:00Z',
    description: 'Enjoy 20% off your Chorki Premium subscription.',
    category: 'Entertainment',
    rewardType: 'single',
    source: 'partner',
    partnerId: 'prt-chorki',
    pricingType: 'fixed',
    sku: 'RWD-CHORKI-001',
  },
]

// ─── Tiers ────────────────────────────────────────────────────
export type QualificationMethod = 'balance' | 'lifetime' | 'both'

export type TierRecord = {
  id: string
  name: string
  description: string
  priority: number
  minPoints: number
  maxPoints: number
  minLifetimeEarned: number
  status: 'Active' | 'Draft'
  createdAt: string
  // New fields (Phase 5 creation flow)
  color?: string
  multiplier?: number
  qualificationMethod?: QualificationMethod
  exclusiveRewardIds?: string[]
  customBenefits?: string[]
  gracePeriodDays?: number
  updatedAt?: string
}

export const TIERS: TierRecord[] = [
  { id: 't-001', name: 'Basic', description: 'Entry tier', priority: 1, minPoints: 0, maxPoints: 999, minLifetimeEarned: 0, status: 'Active', createdAt: '2026-04-15T07:10:00Z', color: '#A3A3A3', multiplier: 1.0, qualificationMethod: 'both', customBenefits: ['Welcome bonus'] },
  { id: 't-002', name: 'Silver', description: 'Engaged members', priority: 2, minPoints: 1000, maxPoints: 2999, minLifetimeEarned: 1000, status: 'Active', createdAt: '2026-04-15T07:15:00Z', color: '#C0C0C0', multiplier: 1.25, qualificationMethod: 'both', customBenefits: ['Priority support'] },
  { id: 't-003', name: 'Gold', description: 'Premium members', priority: 3, minPoints: 3000, maxPoints: 7999, minLifetimeEarned: 3000, status: 'Active', createdAt: '2026-04-15T07:20:00Z', color: '#FFD700', multiplier: 1.5, qualificationMethod: 'both', customBenefits: ['Priority support', 'Free delivery'] },
  { id: 't-004', name: 'Platinum', description: 'Top-tier members', priority: 4, minPoints: 8000, maxPoints: 999999, minLifetimeEarned: 8000, status: 'Active', createdAt: '2026-04-15T07:25:00Z', color: '#E5E4E2', multiplier: 2.0, qualificationMethod: 'both', customBenefits: ['Priority support', 'Free delivery', 'Early access', 'Exclusive events'] },
]
