import { Routes, Route, Navigate } from 'react-router-dom'
import { AppShell } from '@/components/layout/AppShell'
import { DesignSystemPage } from '@/pages/design-system/DesignSystemPage'
import { DashboardPage } from '@/pages/dashboard/DashboardPage'
import { useAuth } from '@/stores/auth-store'
import { OffersListPage } from '@/pages/partner/OffersListPage'
import { NewOfferPage } from '@/pages/partner/NewOfferPage'
import { OfferDetailPage } from '@/pages/partner/OfferDetailPage'
import { EditOfferPage } from '@/pages/partner/EditOfferPage'
import { InvitationsPage } from '@/pages/partner/InvitationsPage'
import { SettlementsPage } from '@/pages/partner/SettlementsPage'
import { PartnerSettingsPage } from '@/pages/partner/PartnerSettingsPage'
import { ProgramsListPage } from '@/pages/programs/ProgramsListPage'
import { NewProgramPage } from '@/pages/programs/NewProgramPage'
import { ProgramDetailPage } from '@/pages/programs/ProgramDetailPage'
import { EditProgramPage } from '@/pages/programs/EditProgramPage'
import { NewRulePage } from '@/pages/programs/rules/NewRulePage'
import { RuleDetailPage } from '@/pages/programs/rules/RuleDetailPage'
import { EditRulePage } from '@/pages/programs/rules/EditRulePage'
import { TiersListPage } from '@/pages/tiers/TiersListPage'
import { NewTierPage } from '@/pages/tiers/NewTierPage'
import { TierDetailPage } from '@/pages/tiers/TierDetailPage'
import { EditTierPage } from '@/pages/tiers/EditTierPage'
import { RewardsListPage } from '@/pages/rewards/RewardsListPage'
import { NewRewardPage } from '@/pages/rewards/NewRewardPage'
import { RewardDetailPage } from '@/pages/rewards/RewardDetailPage'
import { EditRewardPage } from '@/pages/rewards/EditRewardPage'
import { VoucherCodesPage } from '@/pages/voucher-codes/VoucherCodesPage'
import { RedemptionsPage } from '@/pages/redemptions/RedemptionsPage'
import { LedgerPage } from '@/pages/ledger/LedgerPage'
import { UsersPage } from '@/pages/users/UsersPage'
import { MarketplacePage } from '@/pages/marketplace/MarketplacePage'
import { PartnershipsPage } from '@/pages/partnerships/PartnershipsPage'
import { ApiKeysPage } from '@/pages/api-keys/ApiKeysPage'
import { AuditLogsPage } from '@/pages/audit-logs/AuditLogsPage'
import { AnalyticsPage } from '@/pages/analytics/AnalyticsPage'
import { SettingsPage } from '@/pages/settings/SettingsPage'
import { Step1Program } from '@/pages/setup/Step1Program'
import { Step2Tiers } from '@/pages/setup/Step2Tiers'
import { Step3Rules } from '@/pages/setup/Step3Rules'
import { Step4Rewards } from '@/pages/setup/Step4Rewards'
import { KycPage } from '@/pages/kyc/KycPage'
import { PagePlaceholder } from '@/components/prototype/PagePlaceholder'

// Route guard — redirect unverified tenant/partner to dashboard (where KycGate renders)
function KycGuard({ children }: { children: React.ReactNode }) {
  const role = useAuth((s) => s.role)
  const kycStatus = useAuth((s) => s.kycStatus)
  const needsKyc = (role === 'tenant' || role === 'partner') && kycStatus !== 'verified'
  if (needsKyc) return <Navigate to="/dashboard" replace />
  return <>{children}</>
}

// Platform Admin stubs — Phase 6 deferred
const STUB_ROUTES: Array<{ path: string; title: string; description: string; phase: string }> = [
  { path: '/tenants', title: 'Tenants', description: 'Brands running loyalty programs on LoyalX', phase: 'Phase 6' },
  { path: '/partners', title: 'Partners', description: 'Reward providers in the marketplace', phase: 'Phase 6' },
  { path: '/admins', title: 'Admins', description: 'Platform administrators with access', phase: 'Phase 6' },
  { path: '/roles', title: 'Roles & Permissions', description: 'Role-based access control matrix', phase: 'Phase 6' },
]

// Role-aware wrappers — same URL, different content by active role
function SettingsRouter() {
  const role = useAuth((s) => s.role)
  if (role === 'partner') return <PartnerSettingsPage />
  return <SettingsPage />
}

function OffersRouter() {
  // Partner: their own catalog. Platform: review queue (stub for now).
  const role = useAuth((s) => s.role)
  if (role === 'partner') return <OffersListPage />
  return (
    <PagePlaceholder
      title="Offers"
      description="Review queue for partner-submitted offers"
      phase="Phase 6"
    />
  )
}

function App() {
  return (
    <Routes>
      {/* Standalone routes (outside shell) */}
      <Route path="/design-system" element={<DesignSystemPage />} />

      {/* Setup wizard — full-screen, outside shell */}
      <Route path="/setup" element={<Step1Program />} />
      <Route path="/setup/tiers" element={<Step2Tiers />} />
      <Route path="/setup/rules" element={<Step3Rules />} />
      <Route path="/setup/rewards" element={<Step4Rewards />} />

      {/* KYC wizard — full-screen, outside shell (accessible even when unverified) */}
      <Route path="/kyc" element={<KycPage />} />

      {/* App shell routes */}
      <Route element={<AppShell />}>
        <Route index element={<Navigate to="/dashboard" replace />} />
        <Route path="/dashboard" element={<DashboardPage />} />

        {/* Tenant creation flows — KYC-gated */}
        <Route path="/programs" element={<KycGuard><ProgramsListPage /></KycGuard>} />
        <Route path="/programs/new" element={<KycGuard><NewProgramPage /></KycGuard>} />
        <Route path="/programs/:id" element={<KycGuard><ProgramDetailPage /></KycGuard>} />
        <Route path="/programs/:id/edit" element={<KycGuard><EditProgramPage /></KycGuard>} />
        <Route path="/programs/:programId/rules/new" element={<KycGuard><NewRulePage /></KycGuard>} />
        <Route path="/programs/:programId/rules/:id" element={<KycGuard><RuleDetailPage /></KycGuard>} />
        <Route path="/programs/:programId/rules/:id/edit" element={<KycGuard><EditRulePage /></KycGuard>} />
        <Route path="/tiers" element={<KycGuard><TiersListPage /></KycGuard>} />
        <Route path="/tiers/new" element={<KycGuard><NewTierPage /></KycGuard>} />
        <Route path="/tiers/:id" element={<KycGuard><TierDetailPage /></KycGuard>} />
        <Route path="/tiers/:id/edit" element={<KycGuard><EditTierPage /></KycGuard>} />
        <Route path="/rewards" element={<KycGuard><RewardsListPage /></KycGuard>} />
        <Route path="/rewards/new" element={<KycGuard><NewRewardPage /></KycGuard>} />
        <Route path="/rewards/:id" element={<KycGuard><RewardDetailPage /></KycGuard>} />
        <Route path="/rewards/:id/edit" element={<KycGuard><EditRewardPage /></KycGuard>} />

        {/* Shared pages (work for tenant + partner) — KYC-gated */}
        <Route path="/voucher-codes" element={<KycGuard><VoucherCodesPage /></KycGuard>} />
        <Route path="/redemptions" element={<KycGuard><RedemptionsPage /></KycGuard>} />
        <Route path="/ledger" element={<KycGuard><LedgerPage /></KycGuard>} />
        <Route path="/users" element={<KycGuard><UsersPage /></KycGuard>} />
        <Route path="/marketplace" element={<KycGuard><MarketplacePage /></KycGuard>} />
        <Route path="/partnerships" element={<KycGuard><PartnershipsPage /></KycGuard>} />
        <Route path="/api-keys" element={<KycGuard><ApiKeysPage /></KycGuard>} />
        <Route path="/audit-logs" element={<KycGuard><AuditLogsPage /></KycGuard>} />
        <Route path="/analytics" element={<KycGuard><AnalyticsPage /></KycGuard>} />

        {/* Role-aware shared routes — KYC-gated */}
        <Route path="/settings" element={<KycGuard><SettingsRouter /></KycGuard>} />
        <Route path="/offers" element={<KycGuard><OffersRouter /></KycGuard>} />

        {/* Partner-specific — Offer CRUD */}
        <Route path="/offers/new" element={<KycGuard><NewOfferPage /></KycGuard>} />
        <Route path="/offers/:id" element={<KycGuard><OfferDetailPage /></KycGuard>} />
        <Route path="/offers/:id/edit" element={<KycGuard><EditOfferPage /></KycGuard>} />

        {/* Partner-specific — Invitations & Settlements */}
        <Route path="/invitations" element={<KycGuard><InvitationsPage /></KycGuard>} />
        <Route path="/settlements" element={<KycGuard><SettlementsPage /></KycGuard>} />

        {/* Platform Admin stubs */}
        {STUB_ROUTES.map((r) => (
          <Route
            key={r.path}
            path={r.path}
            element={
              <PagePlaceholder title={r.title} description={r.description} phase={r.phase} />
            }
          />
        ))}
      </Route>

      {/* Fallback */}
      <Route
        path="*"
        element={
          <div className="min-h-screen flex items-center justify-center bg-background">
            <div className="text-center space-y-2">
              <p className="text-sm text-muted-foreground">Page not found</p>
              <a href="/dashboard" className="text-sm underline underline-offset-4">
                Go to dashboard
              </a>
            </div>
          </div>
        }
      />
    </Routes>
  )
}

export default App
