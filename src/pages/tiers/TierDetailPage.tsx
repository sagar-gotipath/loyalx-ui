import { useState } from 'react'
import { useNavigate, useParams, Link, Navigate } from 'react-router-dom'
import {
  ArrowLeft,
  Pencil,
  Play,
  Trash2,
  MoreHorizontal,
  Medal,
  Sparkles,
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
import { TierBoundaryMap } from './TierBoundaryMap'
import { useEntities } from '@/stores/entity-store'
import { formatDateTime, formatPoints } from '@/lib/format'

export function TierDetailPage() {
  const { id = '' } = useParams()
  const navigate = useNavigate()
  const tier = useEntities((s) => s.tiers.find((t) => t.id === id))
  const tiers = useEntities((s) => s.tiers)
  const rewards = useEntities((s) => s.rewards)
  const updateTier = useEntities((s) => s.updateTier)
  const deleteTier = useEntities((s) => s.deleteTier)
  const addTier = useEntities((s) => s.addTier)

  const [deleteOpen, setDeleteOpen] = useState(false)

  if (!tier) return <Navigate to="/tiers" replace />

  const exclusiveRewards = rewards.filter((r) => tier.exclusiveRewardIds?.includes(r.id))

  function handleToggleStatus() {
    const next = tier!.status === 'Active' ? 'Draft' : 'Active'
    updateTier(tier!.id, { status: next, updatedAt: new Date().toISOString() })
    toast.success(`Tier '${tier!.name}' is now ${next.toLowerCase()}`)
  }

  function handleDelete() {
    const snapshot = tier!
    deleteTier(snapshot.id)
    setDeleteOpen(false)
    toast(`Tier '${snapshot.name}' deleted`, {
      action: {
        label: 'Undo',
        onClick: () => {
          addTier(snapshot)
          toast.success(`Restored '${snapshot.name}'`)
        },
      },
    })
    navigate('/tiers')
  }

  const qualificationLabel = {
    balance: 'Points balance',
    lifetime: 'Lifetime earned',
    both: 'Balance + lifetime (both)',
  }[tier.qualificationMethod ?? 'both']

  return (
    <PageContainer>
      <div className="mb-4">
        <Button variant="ghost" size="sm" asChild>
          <Link to="/tiers">
            <ArrowLeft />
            Back to tiers
          </Link>
        </Button>
      </div>

      {/* Header */}
      <div className="flex items-start justify-between gap-4 mb-6">
        <div className="min-w-0 flex items-start gap-3">
          <div
            className="size-12 rounded-md border border-border flex items-center justify-center shrink-0 mt-1"
            style={{ background: tier.color ?? '#A3A3A3' }}
          >
            <Medal className="size-5" style={{ color: 'var(--color-foreground)', mixBlendMode: 'difference' }} />
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-3 flex-wrap">
              <h1 className="text-2xl font-semibold tracking-tight">{tier.name}</h1>
              <StatusBadge status={tier.status} />
              <Badge variant="outline" className="text-xs">
                Level {tier.priority}
              </Badge>
              {tier.multiplier && tier.multiplier !== 1 && (
                <Badge variant="secondary" className="text-xs">
                  <Sparkles className="size-3" />
                  {tier.multiplier}× earn
                </Badge>
              )}
            </div>
            {tier.description && (
              <p className="text-sm text-muted-foreground mt-1 max-w-2xl">{tier.description}</p>
            )}
          </div>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <Button variant="outline" size="sm" asChild>
            <Link to={`/tiers/${tier.id}/edit`}>
              <Pencil />
              Edit
            </Link>
          </Button>
          <Button size="sm" onClick={handleToggleStatus}>
            <Play />
            {tier.status === 'Active' ? 'Set to Draft' : 'Activate'}
          </Button>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon-sm">
                <MoreHorizontal />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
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

      <div className="grid grid-cols-1 lg:grid-cols-[1fr_340px] gap-6">
        <div className="space-y-4 min-w-0">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Qualification</CardTitle>
              <CardDescription>How members qualify for this tier.</CardDescription>
            </CardHeader>
            <CardContent className="divide-y divide-border">
              <MetaRow label="Method" value={qualificationLabel} />
              {(tier.qualificationMethod === 'balance' ||
                tier.qualificationMethod === 'both' ||
                !tier.qualificationMethod) && (
                <>
                  <MetaRow
                    label="Minimum balance"
                    value={
                      <span className="font-mono tabular-nums">
                        {formatPoints(tier.minPoints)}
                      </span>
                    }
                  />
                  <MetaRow
                    label="Maximum balance"
                    value={
                      <span className="font-mono tabular-nums">
                        {tier.maxPoints >= 999999 ? '∞' : formatPoints(tier.maxPoints)}
                      </span>
                    }
                  />
                </>
              )}
              {(tier.qualificationMethod === 'lifetime' ||
                tier.qualificationMethod === 'both' ||
                !tier.qualificationMethod) && (
                <MetaRow
                  label="Minimum lifetime earned"
                  value={
                    <span className="font-mono tabular-nums">
                      {formatPoints(tier.minLifetimeEarned)}
                    </span>
                  }
                />
              )}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-base">Benefits</CardTitle>
              <CardDescription>What members get at this tier.</CardDescription>
            </CardHeader>
            <CardContent className="divide-y divide-border">
              <MetaRow
                label="Earning multiplier"
                value={
                  <span className="font-mono tabular-nums font-medium">
                    {(tier.multiplier ?? 1).toFixed(1)}×
                  </span>
                }
              />
              <MetaRow
                label="Tier-exclusive rewards"
                value={
                  exclusiveRewards.length === 0 ? (
                    <span className="text-xs text-muted-foreground">None</span>
                  ) : (
                    <div className="flex flex-wrap gap-1.5">
                      {exclusiveRewards.map((r) => (
                        <Badge key={r.id} variant="outline" className="text-xs">
                          {r.name}
                        </Badge>
                      ))}
                    </div>
                  )
                }
              />
              <MetaRow
                label="Additional benefits"
                value={
                  !tier.customBenefits || tier.customBenefits.length === 0 ? (
                    <span className="text-xs text-muted-foreground">None</span>
                  ) : (
                    <div className="flex flex-wrap gap-1.5">
                      {tier.customBenefits.map((b) => (
                        <Badge key={b} variant="secondary" className="text-xs">
                          {b}
                        </Badge>
                      ))}
                    </div>
                  )
                }
              />
              {tier.gracePeriodDays && tier.gracePeriodDays > 0 && (
                <MetaRow
                  label="Downgrade grace period"
                  value={`${tier.gracePeriodDays} days`}
                />
              )}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-base">Metadata</CardTitle>
            </CardHeader>
            <CardContent className="divide-y divide-border">
              <MetaRow label="Created" value={formatDateTime(tier.createdAt)} />
              {tier.updatedAt && (
                <MetaRow label="Last updated" value={formatDateTime(tier.updatedAt)} />
              )}
              <MetaRow label="Tier ID" value={<TruncatedId id={tier.id} length={24} />} />
            </CardContent>
          </Card>
        </div>

        {/* Right rail: boundary map */}
        <div>
          <TierBoundaryMap tiers={tiers} currentId={tier.id} />
        </div>
      </div>

      {/* Delete confirmation */}
      <Dialog open={deleteOpen} onOpenChange={setDeleteOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Delete tier '{tier.name}'?</DialogTitle>
            <DialogDescription>
              Members currently in this tier will be re-evaluated and placed in the nearest matching
              tier. This cannot be undone.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={() => setDeleteOpen(false)}>
              Cancel
            </Button>
            <Button variant="destructive" onClick={handleDelete}>
              Delete tier
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </PageContainer>
  )
}

function MetaRow({ label, value }: { label: string; value: React.ReactNode }) {
  return (
    <div className="grid grid-cols-[200px_1fr] gap-4 py-2.5 first:pt-0 last:pb-0">
      <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide">{label}</p>
      <div className="text-sm">{value}</div>
    </div>
  )
}
