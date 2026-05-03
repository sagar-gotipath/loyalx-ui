import { useMemo, useState } from 'react'
import {
  Star,
  ShoppingBag,
  ArrowRight,
  Inbox,
  CheckCircle2,
  XCircle,
  Clock,
  Users,
  TrendingUp,
  MapPin,
  Calendar,
  Wallet,
  Tag,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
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
import { Input } from '@/components/ui/input'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import { Checkbox } from '@/components/ui/checkbox'
import { Separator } from '@/components/ui/separator'
import { toast } from 'sonner'
import { Link } from 'react-router-dom'
import { PageContainer, PageHeader } from '@/components/prototype/PagePlaceholder'
import { EmptyState } from '@/components/prototype/EmptyState'
import { StatusBadge } from '@/components/prototype/StatusBadge'
import { FilterBar, SearchInput } from '@/components/prototype/Filters'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { MARKETPLACE_OFFERS, type MarketplaceOffer } from '@/fixtures'
import { formatPoints, formatRelative } from '@/lib/format'
import { useEntities } from '@/stores/entity-store'

const CATEGORIES = ['All', 'Entertainment', 'Financial', 'Shopping', 'Food & Beverage', 'Transport'] as const

export function MarketplacePage() {
  const [tab, setTab] = useState<'browse' | 'requests'>('browse')
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState<string>('All')
  const [activeOffer, setActiveOffer] = useState<MarketplaceOffer | null>(null)
  const [requestingOffer, setRequestingOffer] = useState<MarketplaceOffer | null>(null)

  const requests = useEntities((s) => s.marketplaceRequests)
  const tiers = useEntities((s) => s.tiers)
  const cancelRequest = useEntities((s) => s.cancelMarketplaceRequest)

  const requestByOfferId = useMemo(() => {
    const map = new Map<string, ReturnType<typeof getActiveRequest>>()
    for (const offer of MARKETPLACE_OFFERS) {
      const r = requests
        .filter((req) => req.offerId === offer.id)
        .sort((a, b) => b.createdAt.localeCompare(a.createdAt))[0]
      map.set(offer.id, r)
    }
    return map
  }, [requests])

  function getActiveRequest(offerId: string) {
    return requests
      .filter((r) => r.offerId === offerId)
      .sort((a, b) => b.createdAt.localeCompare(a.createdAt))[0]
  }

  const filtered = useMemo(() => {
    let results = MARKETPLACE_OFFERS
    if (category !== 'All') results = results.filter((o) => o.category === category)
    if (query) {
      const q = query.toLowerCase()
      results = results.filter(
        (o) => o.offerName.toLowerCase().includes(q) || o.partnerName.toLowerCase().includes(q)
      )
    }
    return results
  }, [query, category])

  const pendingCount = requests.filter((r) => r.status === 'Pending').length

  return (
    <PageContainer>
      <PageHeader
        title="Marketplace"
        description="Browse partner offers and request to add them to your loyalty program. Each request is reviewed by the partner before going live."
      />

      <Tabs value={tab} onValueChange={(v) => setTab(v as 'browse' | 'requests')}>
        <TabsList>
          <TabsTrigger value="browse">
            <ShoppingBag className="size-3.5" />
            Browse offers
          </TabsTrigger>
          <TabsTrigger value="requests">
            <Inbox className="size-3.5" />
            My requests
            {pendingCount > 0 && (
              <span className="ml-1 px-1.5 py-0.5 rounded-full bg-warning/20 text-warning-foreground text-[10px] font-semibold tabular-nums">
                {pendingCount}
              </span>
            )}
          </TabsTrigger>
        </TabsList>

        <TabsContent value="browse" className="mt-4 space-y-4">
          <FilterBar>
            <SearchInput
              value={query}
              onChange={setQuery}
              placeholder="Search offers or partners"
              className="w-72"
            />
            <Select value={category} onValueChange={setCategory}>
              <SelectTrigger className="w-48">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {CATEGORIES.map((c) => (
                  <SelectItem key={c} value={c}>
                    {c === 'All' ? 'All categories' : c}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <div className="ml-auto text-xs text-muted-foreground">{filtered.length} offers</div>
          </FilterBar>

          {filtered.length === 0 ? (
            <EmptyState
              icon={ShoppingBag}
              title="No offers match your filters"
              description="Try clearing the search or changing the category."
            />
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {filtered.map((offer) => {
                const req = requestByOfferId.get(offer.id)
                const cardStatus = computeCardStatus(req?.status)

                return (
                  <Card
                    key={offer.id}
                    className="hover:shadow-md transition-shadow cursor-pointer overflow-hidden p-0"
                    onClick={() => setActiveOffer(offer)}
                  >
                    <div
                      className="h-20 px-4 py-3 flex items-end relative"
                      style={{ background: `linear-gradient(135deg, ${offer.brandColor} 0%, ${offer.brandColor}cc 100%)` }}
                    >
                      <div className="absolute top-2 right-2">
                        {cardStatus && <StatusBadge status={cardStatus} className="bg-white/90 text-foreground" />}
                      </div>
                      <span className="text-white text-xs font-semibold uppercase tracking-wider drop-shadow">
                        {offer.partnerName}
                      </span>
                    </div>
                    <CardContent className="p-5 pt-4">
                      <div className="flex items-start justify-between gap-2 mb-2">
                        <h3 className="text-base font-semibold leading-snug">{offer.offerName}</h3>
                        <Badge variant="outline" className="text-[10px] shrink-0">
                          {offer.category}
                        </Badge>
                      </div>

                      <p className="text-xs text-muted-foreground line-clamp-2 mb-3">
                        {offer.shortDescription}
                      </p>

                      <div className="flex items-center gap-3 text-xs text-muted-foreground mb-4">
                        <span className="flex items-center gap-1">
                          <Star className="size-3 fill-warning text-warning" />
                          <span className="font-medium tabular-nums text-foreground">{offer.rating}</span>
                        </span>
                        <span>·</span>
                        <span className="flex items-center gap-1">
                          <Users className="size-3" />
                          {offer.activeTenantsCount} tenants
                        </span>
                        <span>·</span>
                        <span>{offer.commission} commission</span>
                      </div>

                      <div className="flex items-center justify-between pt-3 border-t border-border">
                        <div>
                          <p className="text-xs text-muted-foreground">Points cost</p>
                          <p className="text-lg font-semibold tabular-nums">
                            {formatPoints(offer.pointsCost)} pts
                          </p>
                        </div>
                        <Button size="sm" variant="outline" onClick={(e) => { e.stopPropagation(); setActiveOffer(offer) }}>
                          View details
                          <ArrowRight />
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                )
              })}
            </div>
          )}
        </TabsContent>

        <TabsContent value="requests" className="mt-4">
          <RequestsTab onCancel={cancelRequest} tiers={tiers} />
        </TabsContent>
      </Tabs>

      {/* Offer detail dialog */}
      <OfferDetailDialog
        offer={activeOffer}
        request={activeOffer ? requestByOfferId.get(activeOffer.id) : undefined}
        onClose={() => setActiveOffer(null)}
        onRequest={(o) => {
          setActiveOffer(null)
          setRequestingOffer(o)
        }}
        onCancel={(reqId) => {
          cancelRequest(reqId)
          toast('Request cancelled')
          setActiveOffer(null)
        }}
      />

      {/* Request modal */}
      <RequestOfferDialog
        offer={requestingOffer}
        onClose={() => setRequestingOffer(null)}
      />
    </PageContainer>
  )
}

function computeCardStatus(status?: string) {
  if (!status) return 'Available'
  if (status === 'Pending') return 'Pending'
  if (status === 'Approved') return 'Approved'
  if (status === 'Rejected') return 'Rejected'
  if (status === 'Cancelled') return 'Available'
  return status
}

// ───────────────────────── Offer Detail Dialog ─────────────────────────

function OfferDetailDialog({
  offer,
  request,
  onClose,
  onRequest,
  onCancel,
}: {
  offer: MarketplaceOffer | null
  request?: ReturnType<typeof useEntities.getState>['marketplaceRequests'][number]
  onClose: () => void
  onRequest: (offer: MarketplaceOffer) => void
  onCancel: (requestId: string) => void
}) {
  if (!offer) return null
  const status = request?.status

  return (
    <Dialog open={!!offer} onOpenChange={(o) => !o && onClose()}>
      <DialogContent className="max-w-2xl p-0 overflow-hidden gap-0 max-h-[90vh] flex flex-col">
        <div
          className="px-6 py-5 text-white shrink-0"
          style={{ background: `linear-gradient(135deg, ${offer.brandColor} 0%, ${offer.brandColor}cc 100%)` }}
        >
          <p className="text-xs font-semibold uppercase tracking-widest opacity-90">
            {offer.partnerName} · {offer.partnerType}
          </p>
          <h2 className="text-2xl font-bold mt-1">{offer.offerName}</h2>
          <p className="text-sm opacity-90 mt-1">{offer.shortDescription}</p>
        </div>

        <div className="overflow-y-auto px-6 py-5 space-y-5">
          {request && (
            <div className="rounded-lg border border-border bg-surface-muted p-3 flex items-start gap-3">
              {request.status === 'Pending' && <Clock className="size-4 text-warning mt-0.5 shrink-0" />}
              {request.status === 'Approved' && <CheckCircle2 className="size-4 text-success mt-0.5 shrink-0" />}
              {request.status === 'Rejected' && <XCircle className="size-4 text-destructive mt-0.5 shrink-0" />}
              <div className="flex-1 min-w-0 text-xs">
                <p className="font-medium text-foreground">
                  {request.status === 'Pending' && `Pending partner approval · requested ${formatRelative(request.createdAt)}`}
                  {request.status === 'Approved' && `Approved · ${formatRelative(request.respondedAt ?? request.createdAt)}`}
                  {request.status === 'Rejected' && `Rejected · ${formatRelative(request.respondedAt ?? request.createdAt)}`}
                  {request.status === 'Cancelled' && `Cancelled · ${formatRelative(request.respondedAt ?? request.createdAt)}`}
                </p>
                {request.partnerNote && (
                  <p className="text-muted-foreground mt-1 italic">"{request.partnerNote}"</p>
                )}
              </div>
            </div>
          )}

          <div className="grid grid-cols-3 gap-3">
            <Stat icon={Wallet} label="Points cost" value={`${formatPoints(offer.pointsCost)} pts`} />
            <Stat icon={Tag} label="Commission" value={offer.commission} />
            <Stat icon={Calendar} label="Validity" value={`${offer.validityDays} days`} />
          </div>

          <Section title="What customers get">
            <p className="text-sm text-foreground/80 leading-relaxed">{offer.description}</p>
          </Section>

          <Section title="Redemption rules">
            <ul className="space-y-1.5">
              {offer.redemptionRules.map((rule) => (
                <li key={rule} className="text-sm text-foreground/80 flex items-start gap-2">
                  <span className="size-1.5 rounded-full bg-foreground/40 mt-2 shrink-0" />
                  <span>{rule}</span>
                </li>
              ))}
            </ul>
          </Section>

          <Section title="Performance across LoyalX">
            <div className="grid grid-cols-2 gap-3">
              <PerfStat
                icon={Users}
                label="Tenants running this"
                value={`${offer.activeTenantsCount} brands`}
              />
              <PerfStat
                icon={TrendingUp}
                label="Avg redemption rate"
                value={`${Math.round(offer.avgRedemptionRate * 100)}%`}
              />
            </div>
          </Section>

          {offer.locations && offer.locations.length > 0 && (
            <Section title="Available in">
              <div className="flex flex-wrap gap-1.5">
                {offer.locations.map((loc) => (
                  <Badge key={loc} variant="outline" className="text-xs">
                    <MapPin className="size-3 mr-1" />
                    {loc}
                  </Badge>
                ))}
              </div>
            </Section>
          )}

          <Section title="Terms & conditions">
            <p className="text-xs text-muted-foreground leading-relaxed">{offer.terms}</p>
          </Section>
        </div>

        <DialogFooter className="px-6 py-4 border-t border-border bg-surface-muted">
          <Button variant="outline" onClick={onClose}>
            Close
          </Button>
          {(!status || status === 'Cancelled') && (
            <Button onClick={() => onRequest(offer)}>
              Request to add
              <ArrowRight />
            </Button>
          )}
          {status === 'Pending' && request && (
            <Button variant="outline" onClick={() => onCancel(request.id)}>
              Cancel request
            </Button>
          )}
          {status === 'Approved' && request?.approvedRewardId && (
            <Button asChild>
              <Link to={`/rewards/${request.approvedRewardId}`}>
                View in My Rewards
                <ArrowRight />
              </Link>
            </Button>
          )}
          {status === 'Approved' && !request?.approvedRewardId && (
            <Button asChild>
              <Link to="/rewards">View in My Rewards<ArrowRight /></Link>
            </Button>
          )}
          {status === 'Rejected' && (
            <Button onClick={() => onRequest(offer)}>Re-request</Button>
          )}
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h4 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2">
        {title}
      </h4>
      {children}
    </div>
  )
}

function Stat({
  icon: Icon,
  label,
  value,
}: {
  icon: React.ComponentType<{ className?: string }>
  label: string
  value: string
}) {
  return (
    <div className="rounded-lg border border-border p-3">
      <div className="flex items-center gap-1.5 text-xs text-muted-foreground mb-1">
        <Icon className="size-3.5" />
        <span>{label}</span>
      </div>
      <p className="text-base font-semibold tabular-nums">{value}</p>
    </div>
  )
}

function PerfStat({
  icon: Icon,
  label,
  value,
}: {
  icon: React.ComponentType<{ className?: string }>
  label: string
  value: string
}) {
  return (
    <div className="rounded-lg bg-surface-muted p-3">
      <div className="flex items-center gap-1.5 text-xs text-muted-foreground mb-1">
        <Icon className="size-3.5" />
        <span>{label}</span>
      </div>
      <p className="text-sm font-semibold">{value}</p>
    </div>
  )
}

// ───────────────────────── Request Modal ─────────────────────────

function RequestOfferDialog({
  offer,
  onClose,
}: {
  offer: MarketplaceOffer | null
  onClose: () => void
}) {
  const tiers = useEntities((s) => s.tiers)
  const createRequest = useEntities((s) => s.createMarketplaceRequest)

  const [launchDate, setLaunchDate] = useState('')
  const [visibility, setVisibility] = useState<'all' | 'tier'>('all')
  const [tierIds, setTierIds] = useState<string[]>([])
  const [expectedVolume, setExpectedVolume] = useState('')
  const [message, setMessage] = useState('')

  if (!offer) return null

  function handleSubmit() {
    if (!offer) return
    createRequest({
      offerId: offer.id,
      proposedLaunchDate: launchDate || undefined,
      proposedVisibility: visibility,
      proposedTierIds: visibility === 'tier' ? tierIds : undefined,
      expectedMonthlyVolume: expectedVolume ? Number(expectedVolume) : undefined,
      message: message || undefined,
    })
    toast.success(`Request sent to ${offer.partnerName}`, {
      description: 'They will review and respond. You\'ll see the status in My Requests.',
    })
    setLaunchDate('')
    setVisibility('all')
    setTierIds([])
    setExpectedVolume('')
    setMessage('')
    onClose()
  }

  function toggleTier(id: string) {
    setTierIds((prev) => (prev.includes(id) ? prev.filter((t) => t !== id) : [...prev, id]))
  }

  return (
    <Dialog open={!!offer} onOpenChange={(o) => !o && onClose()}>
      <DialogContent className="max-w-lg">
        <DialogHeader>
          <DialogTitle>Request to add this offer</DialogTitle>
          <DialogDescription>
            Send a request to <strong>{offer.partnerName}</strong> for "{offer.offerName}". Once they
            approve, the offer will appear in your Rewards as a Draft ready to publish.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-5">
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-2">
              <Label htmlFor="launch-date">Proposed launch <span className="text-muted-foreground font-normal">(optional)</span></Label>
              <Input
                id="launch-date"
                type="date"
                value={launchDate}
                onChange={(e) => setLaunchDate(e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="vol">Expected volume <span className="text-muted-foreground font-normal">(/mo)</span></Label>
              <Input
                id="vol"
                type="number"
                min={0}
                value={expectedVolume}
                onChange={(e) => setExpectedVolume(e.target.value)}
                placeholder="e.g. 50"
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label>Who should see this reward?</Label>
            <RadioGroup value={visibility} onValueChange={(v) => setVisibility(v as 'all' | 'tier')}>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="all" id="vis-all" />
                <Label htmlFor="vis-all" className="font-normal cursor-pointer">All subscribers</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="tier" id="vis-tier" />
                <Label htmlFor="vis-tier" className="font-normal cursor-pointer">Specific tiers only</Label>
              </div>
            </RadioGroup>

            {visibility === 'tier' && (
              <div className="ml-6 mt-2 space-y-2 border-l-2 border-border pl-3">
                {tiers.map((tier) => (
                  <div key={tier.id} className="flex items-center gap-2">
                    <Checkbox
                      id={`tier-${tier.id}`}
                      checked={tierIds.includes(tier.id)}
                      onCheckedChange={() => toggleTier(tier.id)}
                    />
                    <Label htmlFor={`tier-${tier.id}`} className="font-normal cursor-pointer text-sm">
                      {tier.name}
                    </Label>
                  </div>
                ))}
              </div>
            )}
          </div>

          <Separator />

          <div className="space-y-2">
            <Label htmlFor="message">Message to partner <span className="text-muted-foreground font-normal">(optional)</span></Label>
            <Textarea
              id="message"
              rows={3}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="e.g. Why this offer fits your audience, expected volume…"
            />
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={onClose}>Cancel</Button>
          <Button
            onClick={handleSubmit}
            disabled={visibility === 'tier' && tierIds.length === 0}
          >
            Send request
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}

// ───────────────────────── Requests Tab ─────────────────────────

function RequestsTab({
  onCancel,
  tiers,
}: {
  onCancel: (id: string) => void
  tiers: ReturnType<typeof useEntities.getState>['tiers']
}) {
  const requests = useEntities((s) => s.marketplaceRequests)

  if (requests.length === 0) {
    return (
      <EmptyState
        icon={Inbox}
        title="No requests yet"
        description="Browse the marketplace and request offers to add them to your loyalty program."
      />
    )
  }

  const sorted = [...requests].sort((a, b) => b.createdAt.localeCompare(a.createdAt))

  return (
    <div className="space-y-3">
      {sorted.map((req) => {
        const offer = MARKETPLACE_OFFERS.find((o) => o.id === req.offerId)
        if (!offer) return null
        const tierLabels = req.proposedTierIds
          ?.map((id) => tiers.find((t) => t.id === id)?.name)
          .filter(Boolean)

        return (
          <div
            key={req.id}
            className="rounded-lg border border-border bg-card p-4 flex items-start gap-4"
          >
            <div
              className="size-12 rounded-lg shrink-0 flex items-center justify-center text-white text-xs font-bold"
              style={{ background: offer.brandColor }}
            >
              {offer.partnerName.slice(0, 2).toUpperCase()}
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <h3 className="text-sm font-semibold">{offer.offerName}</h3>
                <span className="text-xs text-muted-foreground">· {offer.partnerName}</span>
                <StatusBadge status={req.status} className="ml-1" />
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-3 text-xs">
                <div>
                  <p className="text-muted-foreground uppercase tracking-wide">Requested</p>
                  <p className="font-medium mt-0.5">{formatRelative(req.createdAt)}</p>
                </div>
                {req.respondedAt && (
                  <div>
                    <p className="text-muted-foreground uppercase tracking-wide">Responded</p>
                    <p className="font-medium mt-0.5">{formatRelative(req.respondedAt)}</p>
                  </div>
                )}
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
                {req.proposedLaunchDate && (
                  <div>
                    <p className="text-muted-foreground uppercase tracking-wide">Proposed launch</p>
                    <p className="font-medium mt-0.5">{req.proposedLaunchDate}</p>
                  </div>
                )}
              </div>
              {req.partnerNote && (
                <p className="text-sm text-muted-foreground mt-3 italic">
                  Partner note: "{req.partnerNote}"
                </p>
              )}
              {req.message && (
                <p className="text-xs text-muted-foreground mt-2">
                  Your message: "{req.message}"
                </p>
              )}
            </div>
            <div className="shrink-0 flex items-center gap-2">
              {req.status === 'Pending' && (
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    onCancel(req.id)
                    toast('Request cancelled')
                  }}
                >
                  Cancel
                </Button>
              )}
              {req.status === 'Approved' && req.approvedRewardId && (
                <Button asChild size="sm">
                  <Link to={`/rewards/${req.approvedRewardId}`}>View reward<ArrowRight /></Link>
                </Button>
              )}
            </div>
          </div>
        )
      })}
    </div>
  )
}
