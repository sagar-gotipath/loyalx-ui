import { useMemo, useState } from 'react'
import {
  Mail,
  Check,
  X,
  Inbox,
  Users,
  Eye,
  ShieldCheck,
  ShieldAlert,
  Building2,
  Phone,
  Calendar as CalendarIcon,
  TrendingUp,
  AlertTriangle,
  FileCheck2,
  CircleDot,
  ExternalLink,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { toast } from 'sonner'
import { PageContainer, PageHeader } from '@/components/prototype/PagePlaceholder'
import { StatusBadge } from '@/components/prototype/StatusBadge'
import { EmptyState } from '@/components/prototype/EmptyState'
import { FilterBar, SearchInput } from '@/components/prototype/Filters'
import { useEntities } from '@/stores/entity-store'
import {
  MARKETPLACE_OFFERS,
  type PartnerInvitation,
  type MarketplaceRequest,
  type TenantSnapshot,
} from '@/fixtures'
import { formatPoints, formatRelative } from '@/lib/format'
import { Separator } from '@/components/ui/separator'
import { Card } from '@/components/ui/card'
import { cn } from '@/lib/utils'

const STATUSES = ['All', 'Pending', 'Accepted', 'Declined'] as const
const REQ_STATUSES = ['All', 'Pending', 'Approved', 'Rejected', 'Cancelled'] as const

export function InvitationsPage() {
  const [tab, setTab] = useState<'partnerships' | 'requests'>('partnerships')
  const [query, setQuery] = useState('')
  const [status, setStatus] = useState<string>('All')
  const [declining, setDeclining] = useState<PartnerInvitation | null>(null)
  const [declineReason, setDeclineReason] = useState('')

  const invitations = useEntities((s) => s.invitations)
  const offers = useEntities((s) => s.offers)
  const updateInvitation = useEntities((s) => s.updateInvitation)
  const marketplaceRequests = useEntities((s) => s.marketplaceRequests)
  const approveRequest = useEntities((s) => s.approveMarketplaceRequest)
  const rejectRequest = useEntities((s) => s.rejectMarketplaceRequest)

  const filtered = useMemo(() => {
    let results = invitations
    if (status !== 'All' && tab === 'partnerships')
      results = results.filter((i) => i.status === status)
    if (query)
      results = results.filter((i) =>
        i.tenantName.toLowerCase().includes(query.toLowerCase())
      )
    return results
  }, [invitations, query, status, tab])

  const filteredRequests = useMemo(() => {
    let results = marketplaceRequests
    if (status !== 'All' && tab === 'requests')
      results = results.filter((r) => r.status === status)
    if (query)
      results = results.filter((r) =>
        r.tenantName.toLowerCase().includes(query.toLowerCase())
      )
    return results
  }, [marketplaceRequests, query, status, tab])

  const pendingInvCount = invitations.filter((i) => i.status === 'Pending').length
  const pendingReqCount = marketplaceRequests.filter((r) => r.status === 'Pending').length

  function handleAccept(inv: PartnerInvitation) {
    updateInvitation(inv.id, { status: 'Accepted' })
    toast.success(`Accepted partnership with ${inv.tenantName}`, {
      description: 'They can now import your approved offers into their loyalty program.',
    })
  }

  function handleDecline() {
    if (!declining) return
    updateInvitation(declining.id, { status: 'Declined' })
    toast(`Declined ${declining.tenantName}'s request`)
    setDeclining(null)
    setDeclineReason('')
  }

  return (
    <PageContainer>
      <PageHeader
        title="Inbox"
        description="Partnership invitations and offer requests from tenants who want to feature your rewards."
      />

      <Tabs value={tab} onValueChange={(v) => { setTab(v as 'partnerships' | 'requests'); setStatus('All') }}>
        <TabsList>
          <TabsTrigger value="partnerships">
            <Users className="size-3.5" />
            Partnership invitations
            {pendingInvCount > 0 && (
              <span className="ml-1 px-1.5 py-0.5 rounded-full bg-destructive/15 text-destructive text-[10px] font-semibold tabular-nums">
                {pendingInvCount}
              </span>
            )}
          </TabsTrigger>
          <TabsTrigger value="requests">
            <Inbox className="size-3.5" />
            Offer requests
            {pendingReqCount > 0 && (
              <span className="ml-1 px-1.5 py-0.5 rounded-full bg-destructive/15 text-destructive text-[10px] font-semibold tabular-nums">
                {pendingReqCount}
              </span>
            )}
          </TabsTrigger>
        </TabsList>

        {/* ─── Partnership Invitations ─── */}
        <TabsContent value="partnerships" className="mt-4 space-y-4">
          {pendingInvCount > 0 && (
            <div className="rounded-lg border border-border bg-surface-muted p-4 flex items-center gap-3">
              <div className="size-8 rounded-md bg-foreground text-background flex items-center justify-center shrink-0">
                <Mail className="size-4" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium">
                  {pendingInvCount} pending {pendingInvCount === 1 ? 'invitation' : 'invitations'}
                </p>
                <p className="text-xs text-muted-foreground mt-0.5">
                  Each tenant who partners with you gets access to all your approved offers at the
                  agreed commission rate.
                </p>
              </div>
            </div>
          )}

          <FilterBar>
            <SearchInput
              value={query}
              onChange={setQuery}
              placeholder="Search tenants"
              className="w-64"
            />
            <Select value={status} onValueChange={setStatus}>
              <SelectTrigger className="w-36">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {STATUSES.map((s) => (
                  <SelectItem key={s} value={s}>
                    {s}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <div className="ml-auto text-xs text-muted-foreground">
              {filtered.length} of {invitations.length}
            </div>
          </FilterBar>

          {filtered.length === 0 ? (
            <EmptyState
              icon={Mail}
              title="No invitations"
              description="When tenants want to partner with you, their requests will appear here."
            />
          ) : (
            <div className="space-y-3">
              {filtered.map((inv) => {
                const interestedOffer = inv.interestedOfferId
                  ? offers.find((o) => o.id === inv.interestedOfferId)
                  : null
                return (
                  <div
                    key={inv.id}
                    className="rounded-lg border border-border bg-card p-4 flex items-start gap-4"
                  >
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-3 flex-wrap">
                        <h3 className="text-base font-semibold">{inv.tenantName}</h3>
                        <Badge variant="outline" className="text-xs">
                          {inv.tenantCategory}
                        </Badge>
                        <StatusBadge status={inv.status} />
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-3 text-xs">
                        <div>
                          <p className="text-muted-foreground uppercase tracking-wide">Received</p>
                          <p className="font-medium mt-0.5">{formatRelative(inv.receivedAt)}</p>
                        </div>
                        <div>
                          <p className="text-muted-foreground uppercase tracking-wide">
                            Proposed commission
                          </p>
                          <p className="font-medium mt-0.5 tabular-nums">
                            {inv.proposedCommission}%
                          </p>
                        </div>
                        <div>
                          <p className="text-muted-foreground uppercase tracking-wide">
                            Interested in
                          </p>
                          <p className="font-medium mt-0.5">
                            {interestedOffer ? interestedOffer.name : 'All offers'}
                          </p>
                        </div>
                      </div>
                      {inv.message && (
                        <p className="text-sm text-muted-foreground mt-3 italic">
                          "{inv.message}"
                        </p>
                      )}
                    </div>
                    {inv.status === 'Pending' && (
                      <div className="flex items-center gap-2 shrink-0">
                        <Button variant="outline" size="sm" onClick={() => setDeclining(inv)}>
                          <X />
                          Decline
                        </Button>
                        <Button size="sm" onClick={() => handleAccept(inv)}>
                          <Check />
                          Accept
                        </Button>
                      </div>
                    )}
                  </div>
                )
              })}
            </div>
          )}
        </TabsContent>

        {/* ─── Offer Requests ─── */}
        <TabsContent value="requests" className="mt-4 space-y-4">
          {pendingReqCount > 0 && (
            <div className="rounded-lg border border-border bg-surface-muted p-4 flex items-center gap-3">
              <div className="size-8 rounded-md bg-foreground text-background flex items-center justify-center shrink-0">
                <Inbox className="size-4" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium">
                  {pendingReqCount} pending offer {pendingReqCount === 1 ? 'request' : 'requests'}
                </p>
                <p className="text-xs text-muted-foreground mt-0.5">
                  Approving sends the offer to the tenant's Rewards as a Draft. They publish it to their members.
                </p>
              </div>
            </div>
          )}

          <FilterBar>
            <SearchInput
              value={query}
              onChange={setQuery}
              placeholder="Search tenants"
              className="w-64"
            />
            <Select value={status} onValueChange={setStatus}>
              <SelectTrigger className="w-36">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {REQ_STATUSES.map((s) => (
                  <SelectItem key={s} value={s}>
                    {s}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <div className="ml-auto text-xs text-muted-foreground">
              {filteredRequests.length} of {marketplaceRequests.length}
            </div>
          </FilterBar>

          {filteredRequests.length === 0 ? (
            <EmptyState
              icon={Inbox}
              title="No offer requests"
              description="When tenants ask to add one of your offers to their program, requests appear here."
            />
          ) : (
            <div className="space-y-3">
              {filteredRequests.map((req) => (
                <OfferRequestRow
                  key={req.id}
                  req={req}
                  onApprove={(note) => {
                    const reward = approveRequest(req.id, note)
                    if (reward) {
                      const offer = MARKETPLACE_OFFERS.find((o) => o.id === req.offerId)
                      toast.success(`Approved ${req.tenantName}'s request`, {
                        description: `"${offer?.offerName}" was added to their Rewards as a Draft.`,
                      })
                    }
                  }}
                  onReject={(note) => {
                    rejectRequest(req.id, note)
                    toast(`Declined ${req.tenantName}'s request`)
                  }}
                />
              ))}
            </div>
          )}
        </TabsContent>
      </Tabs>

      {/* Decline confirmation with optional reason */}
      <Dialog open={!!declining} onOpenChange={(open) => !open && setDeclining(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Decline {declining?.tenantName}'s request?</DialogTitle>
            <DialogDescription>
              They'll be notified that you declined. You can leave an optional note explaining why.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-2">
            <Label htmlFor="decline-reason">Note (optional)</Label>
            <Textarea
              id="decline-reason"
              rows={3}
              value={declineReason}
              onChange={(e) => setDeclineReason(e.target.value)}
              placeholder="e.g. Not a good fit for our audience at this time."
            />
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setDeclining(null)}>
              Cancel
            </Button>
            <Button variant="destructive" onClick={handleDecline}>
              Decline request
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </PageContainer>
  )
}

function OfferRequestRow({
  req,
  onApprove,
  onReject,
}: {
  req: MarketplaceRequest
  onApprove: (note?: string) => void
  onReject: (note?: string) => void
}) {
  const [reviewing, setReviewing] = useState(false)
  const tiers = useEntities((s) => s.tiers)
  const offer = MARKETPLACE_OFFERS.find((o) => o.id === req.offerId)
  if (!offer) return null

  const tierLabels = req.proposedTierIds
    ?.map((id) => tiers.find((t) => t.id === id)?.name)
    .filter(Boolean)

  return (
    <>
      <div className="rounded-lg border border-border bg-card p-4 flex items-start gap-4">
        <div
          className="size-12 rounded-lg shrink-0 flex items-center justify-center text-white text-xs font-bold"
          style={{ background: offer.brandColor }}
        >
          {offer.partnerName.slice(0, 2).toUpperCase()}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <h3 className="text-sm font-semibold">{req.tenantName}</h3>
            <KycPill status={req.tenantSnapshot.kycStatus} />
            <span className="text-xs text-muted-foreground">wants to add</span>
            <span className="text-sm font-medium">"{offer.offerName}"</span>
            <StatusBadge status={req.status} className="ml-1" />
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 mt-3 text-xs">
            <div>
              <p className="text-muted-foreground uppercase tracking-wide">Received</p>
              <p className="font-medium mt-0.5">{formatRelative(req.createdAt)}</p>
            </div>
            <div>
              <p className="text-muted-foreground uppercase tracking-wide">Audience</p>
              <p className="font-medium mt-0.5 tabular-nums">
                {req.tenantSnapshot.totalMembers.toLocaleString()} members
              </p>
            </div>
            <div>
              <p className="text-muted-foreground uppercase tracking-wide">Trust score</p>
              <p
                className={cn(
                  'font-semibold mt-0.5 tabular-nums',
                  req.tenantSnapshot.trustScore >= 80
                    ? 'text-success'
                    : req.tenantSnapshot.trustScore >= 60
                    ? 'text-warning-foreground'
                    : 'text-destructive'
                )}
              >
                {req.tenantSnapshot.trustScore}/100
              </p>
            </div>
            <div>
              <p className="text-muted-foreground uppercase tracking-wide">Expected volume</p>
              <p className="font-medium mt-0.5 tabular-nums">
                {req.expectedMonthlyVolume ? `${req.expectedMonthlyVolume}/mo` : '—'}
              </p>
            </div>
            <div>
              <p className="text-muted-foreground uppercase tracking-wide">Visibility</p>
              <p className="font-medium mt-0.5">
                {req.proposedVisibility === 'all'
                  ? 'All subscribers'
                  : tierLabels && tierLabels.length > 0
                  ? tierLabels.join(', ')
                  : 'Specific tiers'}
              </p>
            </div>
          </div>
          {req.partnerNote && req.status !== 'Pending' && (
            <p className="text-xs text-muted-foreground mt-2">Your note: "{req.partnerNote}"</p>
          )}
        </div>
        <div className="shrink-0 flex items-center gap-2">
          <Button
            variant={req.status === 'Pending' ? 'default' : 'outline'}
            size="sm"
            onClick={() => setReviewing(true)}
          >
            <Eye />
            {req.status === 'Pending' ? 'Review request' : 'View details'}
          </Button>
        </div>
      </div>

      <ReviewRequestDialog
        open={reviewing}
        onClose={() => setReviewing(false)}
        req={req}
        onApprove={(note) => {
          onApprove(note)
          setReviewing(false)
        }}
        onReject={(note) => {
          onReject(note)
          setReviewing(false)
        }}
      />
    </>
  )
}

// ───────────────────────── Review Dialog (full tenant context) ─────────────────────────

function ReviewRequestDialog({
  open,
  onClose,
  req,
  onApprove,
  onReject,
}: {
  open: boolean
  onClose: () => void
  req: MarketplaceRequest
  onApprove: (note?: string) => void
  onReject: (note?: string) => void
}) {
  const [decision, setDecision] = useState<'approve' | 'reject' | null>(null)
  const [note, setNote] = useState('')
  const tiers = useEntities((s) => s.tiers)
  const offer = MARKETPLACE_OFFERS.find((o) => o.id === req.offerId)
  if (!offer) return null

  const t = req.tenantSnapshot
  const tierLabels = req.proposedTierIds
    ?.map((id) => tiers.find((t) => t.id === id)?.name)
    .filter(Boolean) as string[] | undefined

  function submit() {
    if (decision === 'approve') onApprove(note || undefined)
    else if (decision === 'reject') onReject(note || undefined)
    setDecision(null)
    setNote('')
  }

  return (
    <Dialog open={open} onOpenChange={(o) => !o && (onClose(), setDecision(null), setNote(''))}>
      <DialogContent className="max-w-3xl p-0 overflow-hidden gap-0 max-h-[92vh] flex flex-col">
        {/* Header */}
        <div className="px-6 py-4 border-b border-border bg-surface-muted shrink-0">
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <p className="text-xs uppercase tracking-widest text-muted-foreground font-semibold">
                Offer request · {formatRelative(req.createdAt)}
              </p>
              <h2 className="text-xl font-bold mt-1 truncate">
                {req.tenantName}
              </h2>
              <p className="text-sm text-muted-foreground mt-0.5">
                wants to add <span className="font-medium text-foreground">"{offer.offerName}"</span> to their loyalty program
              </p>
            </div>
            <StatusBadge status={req.status} />
          </div>
        </div>

        <div className="overflow-y-auto px-6 py-5 space-y-6 flex-1">
          {/* Trust signals row */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <TrustStat
              icon={t.trustScore >= 80 ? ShieldCheck : ShieldAlert}
              label="Trust score"
              value={`${t.trustScore}/100`}
              tone={t.trustScore >= 80 ? 'good' : t.trustScore >= 60 ? 'warn' : 'bad'}
            />
            <TrustStat
              icon={Users}
              label="Total members"
              value={t.totalMembers.toLocaleString()}
            />
            <TrustStat
              icon={TrendingUp}
              label="Avg redemptions/mo"
              value={t.avgMonthlyRedemptions.toLocaleString()}
            />
            <TrustStat
              icon={CalendarIcon}
              label="On LoyalX since"
              value={`${t.loyalxTenureMonths} mo`}
            />
          </div>

          {/* KYC */}
          <Card className="p-0">
            <div className="px-4 py-3 border-b border-border flex items-center justify-between">
              <div className="flex items-center gap-2">
                <FileCheck2 className="size-4" />
                <h3 className="text-sm font-semibold">KYC & compliance</h3>
              </div>
              <KycPill status={t.kycStatus} />
            </div>
            <div className="px-4 py-3 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3 text-xs">
              <Field label="Legal name" value={t.legalName} />
              <Field label="Trade name" value={t.tradeName} />
              <Field
                label="Verified by"
                value={t.kycVerifiedBy ?? 'Pending review'}
                muted={!t.kycVerifiedBy}
              />
              <Field
                label="Verified on"
                value={t.kycVerifiedAt ? formatRelative(t.kycVerifiedAt) : '—'}
                muted={!t.kycVerifiedAt}
              />
              <Field label="Business reg. no." value={t.businessRegistrationNo ?? '—'} />
              <Field label="TIN" value={t.tinNumber ?? '—'} />
            </div>
            <Separator />
            <div className="px-4 py-3">
              <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2">
                Documents
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {t.kycDocuments.map((doc) => (
                  <div
                    key={doc.label}
                    className="flex items-center gap-2 text-xs px-2 py-1.5 rounded border border-border"
                  >
                    {doc.verified ? (
                      <Check className="size-3.5 text-success shrink-0" />
                    ) : (
                      <CircleDot className="size-3.5 text-warning-foreground shrink-0" />
                    )}
                    <span className={cn('flex-1', !doc.verified && 'text-muted-foreground')}>
                      {doc.label}
                    </span>
                    <span className="text-[10px] uppercase tracking-wider text-muted-foreground">
                      {doc.verified ? 'Verified' : 'Pending'}
                    </span>
                  </div>
                ))}
              </div>
            </div>
            <Separator />
            <div className="px-4 py-3 flex flex-wrap gap-2">
              <ComplianceTag ok={t.agreedToPartnerTerms} label="Partner terms accepted" />
              <ComplianceTag ok={t.pdpaCompliant} label="Data-protection compliant" />
            </div>
          </Card>

          {/* Business profile */}
          <Card className="p-0">
            <div className="px-4 py-3 border-b border-border flex items-center gap-2">
              <Building2 className="size-4" />
              <h3 className="text-sm font-semibold">Business profile</h3>
            </div>
            <div className="px-4 py-3 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3 text-xs">
              <Field label="Category" value={t.category} />
              <Field label="Established" value={`${t.yearEstablished} (${new Date().getFullYear() - t.yearEstablished} yrs)`} />
              <Field label="HQ" value={`${t.city}, ${t.country}`} />
              <Field
                label="Website"
                value={
                  t.website ? (
                    <a
                      href={t.website}
                      target="_blank"
                      rel="noreferrer"
                      className="text-foreground inline-flex items-center gap-1 hover:underline"
                    >
                      {t.website.replace(/^https?:\/\//, '')}
                      <ExternalLink className="size-3" />
                    </a>
                  ) : (
                    '—'
                  )
                }
              />
              <Field
                label="Primary contact"
                value={
                  <span>
                    {t.contactName} <span className="text-muted-foreground">· {t.contactEmail}</span>
                  </span>
                }
              />
              <Field
                label="Phone"
                value={
                  <span className="inline-flex items-center gap-1">
                    <Phone className="size-3" />
                    {t.contactPhone}
                  </span>
                }
              />
            </div>
          </Card>

          {/* Audience composition */}
          <Card className="p-0">
            <div className="px-4 py-3 border-b border-border flex items-center gap-2">
              <Users className="size-4" />
              <h3 className="text-sm font-semibold">Audience composition</h3>
            </div>
            <div className="px-4 py-3 space-y-3">
              <div className="grid grid-cols-3 gap-3 text-xs">
                <Field
                  label="Total members"
                  value={<span className="text-base font-semibold tabular-nums">{t.totalMembers.toLocaleString()}</span>}
                />
                <Field
                  label="Monthly active"
                  value={
                    <span className="text-base font-semibold tabular-nums">
                      {t.monthlyActiveMembers.toLocaleString()}
                      <span className="text-xs text-muted-foreground font-normal ml-1">
                        ({Math.round((t.monthlyActiveMembers / t.totalMembers) * 100)}%)
                      </span>
                    </span>
                  }
                />
                <Field
                  label="Active rewards"
                  value={<span className="text-base font-semibold tabular-nums">{t.activeRewardsCount}</span>}
                />
              </div>
              <Separator />
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2">
                  Tier breakdown
                </p>
                <div className="space-y-1.5">
                  {t.tierBreakdown.map((tb) => {
                    const pct = (tb.members / t.totalMembers) * 100
                    return (
                      <div key={tb.tier} className="flex items-center gap-3 text-xs">
                        <span className="w-16 shrink-0 font-medium">{tb.tier}</span>
                        <div className="flex-1 h-2 rounded-full bg-surface-muted overflow-hidden">
                          <div
                            className="h-full bg-foreground rounded-full"
                            style={{ width: `${pct}%` }}
                          />
                        </div>
                        <span className="w-24 shrink-0 text-right tabular-nums text-muted-foreground">
                          {tb.members.toLocaleString()} ({Math.round(pct)}%)
                        </span>
                      </div>
                    )
                  })}
                </div>
              </div>
            </div>
          </Card>

          {/* Track record */}
          <Card className="p-0">
            <div className="px-4 py-3 border-b border-border flex items-center gap-2">
              <TrendingUp className="size-4" />
              <h3 className="text-sm font-semibold">Track record on LoyalX</h3>
            </div>
            <div className="px-4 py-3 grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
              <Field
                label="Active partners"
                value={<span className="text-base font-semibold tabular-nums">{t.activePartnersCount}</span>}
              />
              <Field
                label="Successful redemptions"
                value={
                  <span className="text-base font-semibold tabular-nums text-success">
                    {Math.round(t.successfulRedemptionRate * 100)}%
                  </span>
                }
              />
              <Field
                label="Dispute rate"
                value={
                  <span
                    className={cn(
                      'text-base font-semibold tabular-nums',
                      t.disputeRate < 0.02 ? 'text-success' : t.disputeRate < 0.05 ? 'text-warning-foreground' : 'text-destructive'
                    )}
                  >
                    {(t.disputeRate * 100).toFixed(1)}%
                  </span>
                }
              />
              <Field
                label="Tenure"
                value={
                  <span className="text-base font-semibold tabular-nums">
                    {t.loyalxTenureMonths} mo
                  </span>
                }
              />
            </div>
          </Card>

          {/* Request specifics */}
          <Card className="p-0">
            <div className="px-4 py-3 border-b border-border flex items-center gap-2">
              <Inbox className="size-4" />
              <h3 className="text-sm font-semibold">Request specifics</h3>
            </div>
            <div className="px-4 py-3 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3 text-xs">
              <Field label="Offer" value={offer.offerName} />
              <Field label="Points cost" value={`${formatPoints(offer.pointsCost)} pts`} />
              <Field label="Commission" value={offer.commission} />
              <Field
                label="Visibility"
                value={
                  req.proposedVisibility === 'all'
                    ? 'All subscribers'
                    : tierLabels && tierLabels.length > 0
                    ? tierLabels.join(', ')
                    : 'Specific tiers'
                }
              />
              <Field
                label="Proposed launch"
                value={req.proposedLaunchDate ?? <span className="text-muted-foreground">No specific date</span>}
              />
              <Field
                label="Expected volume"
                value={
                  req.expectedMonthlyVolume
                    ? `${req.expectedMonthlyVolume} redemptions / month`
                    : <span className="text-muted-foreground">Not specified</span>
                }
              />
            </div>
            {req.message && (
              <>
                <Separator />
                <div className="px-4 py-3">
                  <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-1">
                    Message from {req.tenantName}
                  </p>
                  <p className="text-sm text-foreground/80 italic">"{req.message}"</p>
                </div>
              </>
            )}
          </Card>

          {/* Risk callouts */}
          {(t.kycStatus !== 'Verified' || t.disputeRate >= 0.03 || t.trustScore < 70) && (
            <div className="rounded-lg border border-warning/40 bg-warning/5 p-3 flex items-start gap-3">
              <AlertTriangle className="size-4 text-warning-foreground mt-0.5 shrink-0" />
              <div className="text-xs text-foreground/80 space-y-1">
                <p className="font-semibold">Worth a closer look before approving:</p>
                <ul className="list-disc pl-4 space-y-0.5">
                  {t.kycStatus !== 'Verified' && <li>Tenant KYC is {t.kycStatus.toLowerCase()} — some documents are still pending review.</li>}
                  {t.disputeRate >= 0.03 && <li>Dispute rate ({(t.disputeRate * 100).toFixed(1)}%) is above the 3% benchmark.</li>}
                  {t.trustScore < 70 && <li>Trust score below 70 — newer tenant or limited track record.</li>}
                </ul>
              </div>
            </div>
          )}

          {req.status !== 'Pending' && req.partnerNote && (
            <div className="rounded-lg border border-border bg-surface-muted p-3">
              <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-1">
                Your response
              </p>
              <p className="text-sm text-foreground/80 italic">"{req.partnerNote}"</p>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="px-6 py-4 border-t border-border bg-surface-muted shrink-0">
          {req.status === 'Pending' && decision === null && (
            <div className="flex items-center justify-between gap-3">
              <p className="text-xs text-muted-foreground">
                Approving provisions a Draft reward in their catalog. Rejecting notifies the tenant.
              </p>
              <div className="flex items-center gap-2">
                <Button variant="outline" onClick={() => setDecision('reject')}>
                  <X />
                  Reject
                </Button>
                <Button onClick={() => setDecision('approve')}>
                  <Check />
                  Approve
                </Button>
              </div>
            </div>
          )}

          {req.status === 'Pending' && decision !== null && (
            <div className="space-y-3">
              <div className="space-y-2">
                <Label htmlFor="review-note">
                  {decision === 'approve' ? 'Approval note (optional)' : 'Reason for rejection (recommended)'}
                </Label>
                <Textarea
                  id="review-note"
                  rows={2}
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder={
                    decision === 'approve'
                      ? 'e.g. Glad to partner — please launch within 30 days.'
                      : 'e.g. We need stronger redemption volume before partnering.'
                  }
                />
              </div>
              <div className="flex items-center justify-end gap-2">
                <Button variant="outline" onClick={() => { setDecision(null); setNote('') }}>
                  Back
                </Button>
                <Button
                  variant={decision === 'reject' ? 'destructive' : 'default'}
                  onClick={submit}
                >
                  {decision === 'approve' ? 'Approve & provision reward' : 'Reject request'}
                </Button>
              </div>
            </div>
          )}

          {req.status !== 'Pending' && (
            <div className="flex items-center justify-end">
              <Button variant="outline" onClick={onClose}>Close</Button>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  )
}

function KycPill({ status }: { status: TenantSnapshot['kycStatus'] }) {
  const cfg =
    status === 'Verified'
      ? { icon: ShieldCheck, label: 'KYC Verified', cls: 'bg-success/10 text-success border-success/30' }
      : status === 'Pending'
      ? { icon: ShieldAlert, label: 'KYC Pending', cls: 'bg-warning/10 text-warning-foreground border-warning/30' }
      : { icon: ShieldAlert, label: 'KYC Unverified', cls: 'bg-destructive/10 text-destructive border-destructive/30' }
  const Icon = cfg.icon
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider border',
        cfg.cls
      )}
    >
      <Icon className="size-3" />
      {cfg.label}
    </span>
  )
}

function TrustStat({
  icon: Icon,
  label,
  value,
  tone,
}: {
  icon: React.ComponentType<{ className?: string }>
  label: string
  value: string
  tone?: 'good' | 'warn' | 'bad'
}) {
  const toneCls =
    tone === 'good'
      ? 'text-success'
      : tone === 'warn'
      ? 'text-warning-foreground'
      : tone === 'bad'
      ? 'text-destructive'
      : 'text-foreground'
  return (
    <div className="rounded-lg border border-border p-3">
      <div className="flex items-center gap-1.5 text-xs text-muted-foreground mb-1">
        <Icon className="size-3.5" />
        <span>{label}</span>
      </div>
      <p className={cn('text-base font-semibold tabular-nums', toneCls)}>{value}</p>
    </div>
  )
}

function Field({
  label,
  value,
  muted,
}: {
  label: string
  value: React.ReactNode
  muted?: boolean
}) {
  return (
    <div>
      <p className="text-[10px] uppercase tracking-wider text-muted-foreground font-semibold">
        {label}
      </p>
      <div className={cn('mt-0.5 text-foreground', muted && 'text-muted-foreground')}>
        {value}
      </div>
    </div>
  )
}

function ComplianceTag({ ok, label }: { ok: boolean; label: string }) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1 rounded-md px-2 py-1 text-[11px] font-medium border',
        ok
          ? 'bg-success/10 text-success border-success/30'
          : 'bg-destructive/10 text-destructive border-destructive/30'
      )}
    >
      {ok ? <Check className="size-3" /> : <X className="size-3" />}
      {label}
    </span>
  )
}
