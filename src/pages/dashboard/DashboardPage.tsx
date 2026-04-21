import { Navigate, Link } from 'react-router-dom'
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip as RTooltip,
  XAxis,
  YAxis,
} from 'recharts'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { PageContainer, PageHeader } from '@/components/prototype/PagePlaceholder'
import { KycGate } from '@/pages/kyc/KycGate'
import { useAuth } from '@/stores/auth-store'
import { useEntities } from '@/stores/entity-store'
import { ROLE_CONFIGS } from '@/lib/roles'
import {
  TrendingUp,
  Gift,
  Handshake,
  ArrowLeftRight,
  Users as UsersIcon,
  Building2,
  Sparkles,
} from 'lucide-react'
import { POINTS_ACTIVITY_30D } from '@/fixtures'
import { formatPoints } from '@/lib/format'

const KPI_BY_ROLE = {
  tenant: [
    { label: 'Active Programs', value: '1', delta: '↑ 1 this month', icon: Gift },
    { label: 'Members', value: '8', delta: '7 active earners', icon: UsersIcon },
    { label: 'Points Issued (30d)', value: '15,240', delta: '↑ 12% vs prev', icon: TrendingUp },
    { label: 'Redemptions (30d)', value: '12', delta: '30.0% burn rate', icon: ArrowLeftRight },
  ],
  platform: [
    { label: 'Active Tenants', value: '1', delta: '↑ 12% vs last month', icon: Building2 },
    { label: 'Active Programs', value: '2', delta: 'Across all tenants', icon: Gift },
    { label: 'Partners', value: '0', delta: 'Marketplace', icon: Handshake },
    { label: 'Points Issued (30d)', value: '15K', delta: '↑ 12%', icon: TrendingUp },
  ],
  partner: [
    { label: 'Active Offers', value: '2', delta: 'Published in marketplace', icon: Gift },
    { label: 'Partnerships', value: '1', delta: 'Approved tenants', icon: Handshake },
    { label: 'Redemptions (30d)', value: '8', delta: '↑ 4 vs prev', icon: ArrowLeftRight },
    { label: 'Settlement Due', value: '৳2,400', delta: 'Next cycle', icon: TrendingUp },
  ],
}

function ChartTooltip({ active, payload, label }: any) {
  if (!active || !payload || !payload.length) return null
  return (
    <div className="rounded-md border border-border bg-popover px-3 py-2 shadow-sm text-xs">
      <p className="font-medium mb-1">{label}</p>
      {payload.map((item: any) => (
        <p key={item.dataKey} className="flex items-center gap-2 tabular-nums">
          <span
            className="inline-block size-2 rounded-sm"
            style={{ background: item.color }}
          />
          <span className="text-muted-foreground">{item.name}:</span>
          <span className="font-medium">{formatPoints(item.value)}</span>
        </p>
      ))}
    </div>
  )
}

export function DashboardPage() {
  const role = useAuth((s) => s.role)
  const kycStatus = useAuth((s) => s.kycStatus)
  const config = ROLE_CONFIGS[role]
  const kpis = KPI_BY_ROLE[role]
  const programs = useEntities((s) => s.programs)

  // KYC gate — tenant + partner must verify before accessing the platform
  const needsKyc = (role === 'tenant' || role === 'partner') && kycStatus !== 'verified'
  if (needsKyc) {
    const headingByStatus = {
      not_started: 'Verify your business to get started',
      pending: 'Verification in progress',
      rejected: 'Verification needs your attention',
      verified: 'Dashboard',
    } as const
    return (
      <PageContainer>
        <PageHeader
          title={headingByStatus[kycStatus]}
          description="Complete KYC verification to unlock the full platform."
        />
        <KycGate />
      </PageContainer>
    )
  }

  // Auto-redirect Tenant Admin to the wizard when there are no programs (and KYC is verified)
  if (role === 'tenant' && programs.length === 0) {
    return <Navigate to="/setup" replace />
  }

  const headings = {
    tenant: 'Your loyalty program at a glance',
    platform: 'Platform-wide overview',
    partner: 'Offers and settlement overview',
  }

  return (
    <PageContainer>
      <PageHeader title="Dashboard" description={headings[role]} />

      {/* Wizard banner — only for tenant admin with existing programs (not blocking) */}
      {role === 'tenant' && (
        <div className="mb-6 rounded-lg border border-border bg-card p-4 flex items-center gap-3">
          <div className="size-9 rounded-md bg-primary text-primary-foreground flex items-center justify-center shrink-0">
            <Sparkles className="size-4" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-semibold">Want to set up a fresh program?</p>
            <p className="text-xs text-muted-foreground mt-0.5">
              Use the 4-step guided wizard to launch a new loyalty program in minutes.
            </p>
          </div>
          <Button size="sm" asChild>
            <Link to="/setup">Run setup wizard</Link>
          </Button>
        </div>
      )}

      {/* KPIs */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {kpis.map((kpi) => (
          <Card key={kpi.label}>
            <CardHeader className="pb-2">
              <CardDescription className="flex items-center gap-1.5">
                <kpi.icon className="size-3.5" />
                {kpi.label}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-semibold tabular-nums">{kpi.value}</p>
              <p className="text-xs text-muted-foreground mt-1">{kpi.delta}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Chart */}
      <Card className="mb-6">
        <CardHeader>
          <CardTitle>Points Activity — Last 30 Days</CardTitle>
          <CardDescription>
            Welcome back, {config.user.name}. You're viewing as {config.label}.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={260}>
            <AreaChart data={POINTS_ACTIVITY_30D} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
              <defs>
                <linearGradient id="gradEarned" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="var(--color-chart-fill)" stopOpacity={0.35} />
                  <stop offset="100%" stopColor="var(--color-chart-fill)" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="gradRedeemed" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="var(--color-chart-2)" stopOpacity={0.25} />
                  <stop offset="100%" stopColor="var(--color-chart-2)" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="2 4" stroke="var(--color-chart-grid)" vertical={false} />
              <XAxis
                dataKey="day"
                axisLine={false}
                tickLine={false}
                tick={{ fontSize: 11, fill: 'var(--color-muted-foreground)' }}
                interval={4}
              />
              <YAxis
                axisLine={false}
                tickLine={false}
                tick={{ fontSize: 11, fill: 'var(--color-muted-foreground)' }}
                width={40}
              />
              <RTooltip content={<ChartTooltip />} cursor={{ stroke: 'var(--color-chart-grid)' }} />
              <Area
                type="monotone"
                dataKey="earned"
                name="Earned"
                stroke="var(--color-chart-1)"
                strokeWidth={2}
                fill="url(#gradEarned)"
              />
              <Area
                type="monotone"
                dataKey="redeemed"
                name="Redeemed"
                stroke="var(--color-chart-2)"
                strokeWidth={2}
                strokeDasharray="4 2"
                fill="url(#gradRedeemed)"
              />
            </AreaChart>
          </ResponsiveContainer>
          <div className="flex items-center gap-4 mt-3 pt-3 border-t border-border">
            <div className="flex items-center gap-2 text-xs">
              <span
                className="inline-block size-2 rounded-sm"
                style={{ background: 'var(--color-chart-1)' }}
              />
              <span className="text-muted-foreground">Earned</span>
            </div>
            <div className="flex items-center gap-2 text-xs">
              <span
                className="inline-block size-2 rounded-sm"
                style={{ background: 'var(--color-chart-2)' }}
              />
              <span className="text-muted-foreground">Redeemed</span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Bottom row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <Card>
          <CardHeader>
            <CardTitle>Burn Rate</CardTitle>
            <CardDescription>Redeemed / Issued ratio (30 days)</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-4xl font-semibold tabular-nums">30.0%</p>
            <p className="text-xs text-muted-foreground mt-2">
              Healthy range: 20-40%. Higher rates indicate strong engagement.
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Breakage Rate</CardTitle>
            <CardDescription>Expired / Issued ratio (30 days)</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-4xl font-semibold tabular-nums">5.0%</p>
            <p className="text-xs text-muted-foreground mt-2">
              Points that expired before use. Lower is better for member satisfaction.
            </p>
          </CardContent>
        </Card>
      </div>
    </PageContainer>
  )
}
