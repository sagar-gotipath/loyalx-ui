import { useState } from 'react'
import { useNavigate, useParams, Link, Navigate } from 'react-router-dom'
import {
  ArrowLeft,
  Pencil,
  Send,
  Archive,
  Trash2,
  MoreHorizontal,
  Gift,
  Code2,
} from 'lucide-react'
import { toast } from 'sonner'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { PageContainer } from '@/components/prototype/PagePlaceholder'
import { StatusBadge } from '@/components/prototype/StatusBadge'
import { TruncatedId } from '@/components/prototype/TruncatedId'
import { useEntities } from '@/stores/entity-store'
import { MOCK_PARTNERS } from '@/fixtures'
import { formatDate, formatDateTime, formatPoints } from '@/lib/format'

export function RewardDetailPage() {
  const { id = '' } = useParams()
  const navigate = useNavigate()
  const reward = useEntities((s) => s.rewards.find((r) => r.id === id))
  const rewards = useEntities((s) => s.rewards)
  const tiers = useEntities((s) => s.tiers)
  const updateReward = useEntities((s) => s.updateReward)
  const deleteReward = useEntities((s) => s.deleteReward)
  const addReward = useEntities((s) => s.addReward)

  const [deleteOpen, setDeleteOpen] = useState(false)

  if (!reward) return <Navigate to="/rewards" replace />

  const partner = reward.partnerId ? MOCK_PARTNERS.find((p) => p.id === reward.partnerId) : null
  const bundleItems = rewards.filter((r) => reward.bundleItemIds?.includes(r.id))
  const availableTiers = tiers.filter((t) => reward.availableTierIds?.includes(t.id))
  const isBundle = reward.rewardType === 'bundle'
  const isDynamic = reward.pricingType === 'dynamic'

  function togglePublish() {
    const next = reward!.status === 'Published' ? 'Draft' : 'Published'
    updateReward(reward!.id, { status: next, updatedAt: new Date().toISOString() })
    toast.success(`Reward ${next === 'Published' ? 'published' : 'unpublished'}`)
  }

  function handleArchive() {
    updateReward(reward!.id, { status: 'Archived', updatedAt: new Date().toISOString() })
    toast('Reward archived')
  }

  function handleDelete() {
    const snapshot = reward!
    deleteReward(snapshot.id)
    setDeleteOpen(false)
    toast(`Reward '${snapshot.name}' deleted`, {
      action: {
        label: 'Undo',
        onClick: () => {
          addReward(snapshot)
          toast.success(`Restored '${snapshot.name}'`)
        },
      },
    })
    navigate('/rewards')
  }

  return (
    <PageContainer>
      <div className="mb-4">
        <Button variant="ghost" size="sm" asChild>
          <Link to="/rewards">
            <ArrowLeft />
            Back to rewards
          </Link>
        </Button>
      </div>

      {/* Header */}
      <div className="flex items-start justify-between gap-4 mb-6">
        <div className="min-w-0 flex items-start gap-3">
          {reward.imageUrl ? (
            <img
              src={reward.imageUrl}
              alt={reward.name}
              className="size-14 rounded-md border border-border object-cover shrink-0 mt-1"
            />
          ) : (
            <div className="size-14 rounded-md border border-border bg-muted flex items-center justify-center shrink-0 mt-1">
              <Gift className="size-6 text-muted-foreground" />
            </div>
          )}
          <div className="min-w-0">
            <div className="flex items-center gap-3 flex-wrap">
              <h1 className="text-2xl font-semibold tracking-tight">{reward.name}</h1>
              <StatusBadge status={reward.status} />
              {isBundle && <Badge variant="secondary" className="text-xs">Bundle · {bundleItems.length} items</Badge>}
              {isDynamic && <Badge variant="secondary" className="text-xs">Dynamic pricing</Badge>}
              {partner && <Badge variant="outline" className="text-xs">Partner: {partner.name}</Badge>}
            </div>
            {reward.description && (
              <p className="text-sm text-muted-foreground mt-1 max-w-2xl">{reward.description}</p>
            )}
          </div>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <Button variant="outline" size="sm" asChild>
            <Link to={`/rewards/${reward.id}/edit`}>
              <Pencil />
              Edit
            </Link>
          </Button>
          <Button size="sm" onClick={togglePublish}>
            <Send />
            {reward.status === 'Published' ? 'Unpublish' : 'Publish'}
          </Button>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon-sm">
                <MoreHorizontal />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              {reward.type === 'Voucher' && (
                <DropdownMenuItem asChild>
                  <Link to="/voucher-codes">
                    <Code2 />
                    Manage voucher codes
                  </Link>
                </DropdownMenuItem>
              )}
              <DropdownMenuItem onClick={handleArchive}>
                <Archive />
                Archive
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem
                className="text-destructive focus:text-destructive"
                onClick={() => setDeleteOpen(true)}
              >
                <Trash2 />
                Delete
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-6">
        <div className="space-y-4 min-w-0">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Pricing & inventory</CardTitle>
            </CardHeader>
            <CardContent className="divide-y divide-border">
              {!isDynamic ? (
                <MetaRow
                  label="Points cost"
                  value={
                    <span className="font-mono font-medium tabular-nums">
                      {formatPoints(reward.pointsCost)} pts
                    </span>
                  }
                />
              ) : (
                <MetaRow
                  label="Points cost"
                  value={
                    <div className="space-y-1">
                      {[...tiers]
                        .sort((a, b) => a.priority - b.priority)
                        .map((t) => (
                          <div key={t.id} className="flex items-center gap-2 text-sm">
                            <span
                              className="size-2.5 rounded-sm border border-border shrink-0"
                              style={{ background: t.color ?? '#A3A3A3' }}
                            />
                            <span className="w-20">{t.name}:</span>
                            <span className="font-mono tabular-nums font-medium">
                              {formatPoints(reward.tierPricing?.[t.id] ?? reward.pointsCost)} pts
                            </span>
                          </div>
                        ))}
                    </div>
                  }
                />
              )}
              <MetaRow
                label="Stock"
                value={
                  reward.stock === null ? (
                    <span className="text-muted-foreground">Unlimited</span>
                  ) : (
                    <span className="font-mono tabular-nums">
                      {formatPoints(reward.stock)} remaining
                    </span>
                  )
                }
              />
              {reward.redemptionLimit && (
                <MetaRow
                  label="Redemption limit"
                  value={`${reward.redemptionLimit.count} per ${reward.redemptionLimit.period}`}
                />
              )}
              {availableTiers.length > 0 && (
                <MetaRow
                  label="Available to tiers"
                  value={
                    <div className="flex flex-wrap gap-1.5">
                      {availableTiers.map((t) => (
                        <Badge key={t.id} variant="outline" className="text-xs gap-1">
                          <span
                            className="size-2 rounded-sm border border-border shrink-0"
                            style={{ background: t.color ?? '#A3A3A3' }}
                          />
                          {t.name}
                        </Badge>
                      ))}
                    </div>
                  }
                />
              )}
              {(!reward.availableTierIds || reward.availableTierIds.length === 0) && (
                <MetaRow label="Available to tiers" value={<span className="text-xs text-muted-foreground">All tiers</span>} />
              )}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-base">Fulfillment</CardTitle>
              <CardDescription>How this reward is delivered.</CardDescription>
            </CardHeader>
            <CardContent className="divide-y divide-border">
              <MetaRow label="Reward type" value={isBundle ? 'Bundle' : 'Single reward'} />
              {isBundle && (
                <MetaRow
                  label="Bundle contents"
                  value={
                    <ul className="space-y-1 text-sm">
                      {bundleItems.map((i) => (
                        <li key={i.id} className="flex items-center justify-between">
                          <span>{i.name}</span>
                          <span className="text-muted-foreground tabular-nums text-xs">
                            {formatPoints(i.pointsCost)} pts
                          </span>
                        </li>
                      ))}
                    </ul>
                  }
                />
              )}
              <MetaRow label="Source" value={reward.source === 'partner' ? 'Partner' : 'Self'} />
              {partner && <MetaRow label="Partner" value={partner.name} />}
              <MetaRow label="Fulfillment type" value={reward.type} />
              {reward.category && <MetaRow label="Category" value={reward.category} />}
            </CardContent>
          </Card>

          {reward.termsAndConditions && (
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Terms & conditions</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground whitespace-pre-wrap">
                  {reward.termsAndConditions}
                </p>
              </CardContent>
            </Card>
          )}

          <Card>
            <CardHeader>
              <CardTitle className="text-base">Availability & metadata</CardTitle>
            </CardHeader>
            <CardContent className="divide-y divide-border">
              {reward.sku && (
                <MetaRow
                  label="SKU"
                  value={
                    <code className="font-mono text-xs bg-muted px-1.5 py-0.5 rounded">
                      {reward.sku}
                    </code>
                  }
                />
              )}
              {(reward.startDate || reward.endDate) && (
                <MetaRow
                  label="Schedule"
                  value={`${reward.startDate ? formatDate(reward.startDate) : 'Immediate'} → ${reward.endDate ? formatDate(reward.endDate) : 'No end'}`}
                />
              )}
              <MetaRow label="Created" value={formatDateTime(reward.createdAt)} />
              {reward.updatedAt && (
                <MetaRow label="Last updated" value={formatDateTime(reward.updatedAt)} />
              )}
              <MetaRow label="Reward ID" value={<TruncatedId id={reward.id} length={24} />} />
            </CardContent>
          </Card>
        </div>

        {/* Right rail: consumer-facing preview */}
        <div className="lg:sticky lg:top-20 h-fit space-y-3">
          <p className="text-xs font-medium tracking-widest text-muted-foreground uppercase">
            Member preview
          </p>
          <Card className="overflow-hidden">
            {reward.imageUrl ? (
              <img src={reward.imageUrl} alt={reward.name} className="w-full aspect-video object-cover" />
            ) : (
              <div className="w-full aspect-video bg-surface-muted flex items-center justify-center border-b border-border">
                <Gift className="size-8 text-muted-foreground" />
              </div>
            )}
            <CardContent className="p-4">
              {reward.category && (
                <p className="text-[10px] font-medium text-muted-foreground tracking-wide uppercase">
                  {reward.category}
                </p>
              )}
              <h3 className="text-base font-semibold mt-0.5">{reward.name}</h3>
              {reward.description && (
                <p className="text-xs text-muted-foreground mt-1 line-clamp-2">
                  {reward.description}
                </p>
              )}
              <div className="flex items-center justify-between mt-4 pt-3 border-t border-border">
                <span className="text-lg font-semibold tabular-nums">
                  {formatPoints(reward.pointsCost)} pts
                </span>
                <Button size="sm">Redeem</Button>
              </div>
            </CardContent>
          </Card>
          <p className="text-[10px] text-muted-foreground text-center">
            Approximation of how this reward appears in the members' catalog.
          </p>
        </div>
      </div>

      {/* Delete confirmation */}
      <Dialog open={deleteOpen} onOpenChange={setDeleteOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Delete '{reward.name}'?</DialogTitle>
            <DialogDescription>
              Members won't see this reward anymore. Past redemptions remain in your records. This
              cannot be undone.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={() => setDeleteOpen(false)}>
              Cancel
            </Button>
            <Button variant="destructive" onClick={handleDelete}>
              Delete reward
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </PageContainer>
  )
}

function MetaRow({ label, value }: { label: string; value: React.ReactNode }) {
  return (
    <div className="grid grid-cols-[180px_1fr] gap-4 py-2.5 first:pt-0 last:pb-0">
      <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide">{label}</p>
      <div className="text-sm">{value}</div>
    </div>
  )
}
