import { NavLink } from 'react-router-dom'
import { Lock } from 'lucide-react'
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip'
import { cn } from '@/lib/utils'
import { useAuth } from '@/stores/auth-store'
import { useEntities } from '@/stores/entity-store'
import { ROLE_CONFIGS } from '@/lib/roles'
import { ProfileMenu } from './ProfileMenu'

/**
 * Compute role-aware nav badges from entity store.
 * Returns: href → { count, tone } map. tone controls visual style.
 */
function useNavBadges(role: ReturnType<typeof useAuth.getState>['role']) {
  const programs = useEntities((s) => s.programs)
  const tiers = useEntities((s) => s.tiers)
  const rewards = useEntities((s) => s.rewards)
  const offers = useEntities((s) => s.offers)
  const invitations = useEntities((s) => s.invitations)
  const marketplaceRequests = useEntities((s) => s.marketplaceRequests)

  const badges: Record<string, { count: number; tone: 'default' | 'attention' }> = {}

  if (role === 'tenant') {
    const programDrafts = programs.filter((p) => p.status === 'Draft').length
    const tierDrafts = tiers.filter((t) => t.status === 'Draft').length
    const rewardDrafts = rewards.filter((r) => r.status === 'Draft').length
    if (programDrafts > 0) badges['/programs'] = { count: programDrafts, tone: 'default' }
    if (tierDrafts > 0) badges['/tiers'] = { count: tierDrafts, tone: 'default' }
    if (rewardDrafts > 0) badges['/rewards'] = { count: rewardDrafts, tone: 'default' }
  }

  if (role === 'partner') {
    const offerDrafts = offers.filter(
      (o) => o.status === 'Draft' || o.status === 'Rejected'
    ).length
    const underReview = offers.filter((o) => o.status === 'Under Review').length
    const pendingInvites = invitations.filter((i) => i.status === 'Pending').length
    const pendingOfferRequests = marketplaceRequests.filter((r) => r.status === 'Pending').length
    if (offerDrafts + underReview > 0)
      badges['/offers'] = { count: offerDrafts + underReview, tone: 'default' }
    const inboxCount = pendingInvites + pendingOfferRequests
    if (inboxCount > 0)
      badges['/invitations'] = { count: inboxCount, tone: 'attention' }
  }

  if (role === 'tenant') {
    const pendingMarketRequests = marketplaceRequests.filter((r) => r.status === 'Pending').length
    if (pendingMarketRequests > 0)
      badges['/marketplace'] = { count: pendingMarketRequests, tone: 'default' }
  }

  return badges
}

export function Sidebar() {
  const role = useAuth((s) => s.role)
  const kycStatus = useAuth((s) => s.kycStatus)
  const config = ROLE_CONFIGS[role]
  const badges = useNavBadges(role)
  const isLocked = (role === 'tenant' || role === 'partner') && kycStatus !== 'verified'

  return (
    <aside className="w-60 shrink-0 m-3 sticky top-3 self-start h-[calc(100vh-1.5rem)] bg-sidebar rounded-2xl flex flex-col overflow-hidden shadow-sm">
      {/* Brand + role label */}
      <div className="px-5 pt-5 pb-3">
        <div className="flex items-baseline gap-2">
          <span className="text-lg font-semibold tracking-tight text-sidebar-active-foreground">
            LoyalX
          </span>
        </div>
        <p className="text-xs text-muted-foreground mt-0.5">{config.label}</p>
      </div>

      {/* Nav */}
      <nav className="flex-1 overflow-y-auto px-3 py-2 space-y-5">
        {config.nav.map((group) => (
          <div key={group.label}>
            <p className="px-3 mb-1.5 text-[10px] font-semibold tracking-widest text-muted-foreground uppercase">
              {group.label}
            </p>
            <div className="space-y-1">
              {group.items.map((item) => {
                const badge = badges[item.href]
                const itemLocked = isLocked && item.href !== '/dashboard'

                if (itemLocked) {
                  return (
                    <Tooltip key={item.href}>
                      <TooltipTrigger asChild>
                        <div
                          aria-disabled="true"
                          className="flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm text-sidebar-foreground opacity-50 cursor-not-allowed select-none"
                        >
                          <item.icon className="size-4 shrink-0" />
                          <span className="truncate flex-1">{item.label}</span>
                          <Lock className="size-3 shrink-0 text-muted-foreground" />
                        </div>
                      </TooltipTrigger>
                      <TooltipContent side="right">
                        Complete KYC verification to unlock
                      </TooltipContent>
                    </Tooltip>
                  )
                }

                return (
                  <NavLink
                    key={item.href}
                    to={item.href}
                    end={item.href === '/dashboard'}
                    className={({ isActive }) =>
                      cn(
                        'flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm transition-colors',
                        isActive
                          ? 'bg-sidebar-active text-sidebar-active-foreground font-medium'
                          : 'text-sidebar-foreground hover:bg-sidebar-active/60 hover:text-sidebar-active-foreground'
                      )
                    }
                  >
                    <item.icon className="size-4 shrink-0" />
                    <span className="truncate flex-1">{item.label}</span>
                    {badge && (
                      <span
                        className={cn(
                          'ml-auto shrink-0 text-[10px] font-medium tabular-nums px-1.5 h-4 min-w-4 inline-flex items-center justify-center rounded-full',
                          badge.tone === 'attention'
                            ? 'bg-destructive text-destructive-foreground'
                            : 'bg-muted text-muted-foreground'
                        )}
                      >
                        {badge.count}
                      </span>
                    )}
                  </NavLink>
                )
              })}
            </div>
          </div>
        ))}
      </nav>

      {/* Profile menu at bottom */}
      <div className="p-3">
        <ProfileMenu />
      </div>
    </aside>
  )
}
