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
  AlertTriangle,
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
import { formatDateTime, formatPoints } from '@/lib/format'

export function OfferDetailPage() {
  const { id = '' } = useParams()
  const navigate = useNavigate()
  const offer = useEntities((s) => s.offers.find((o) => o.id === id))
  const updateOffer = useEntities((s) => s.updateOffer)
  const deleteOffer = useEntities((s) => s.deleteOffer)
  const addOffer = useEntities((s) => s.addOffer)

  const [deleteOpen, setDeleteOpen] = useState(false)

  if (!offer) return <Navigate to="/offers" replace />

  function handleSubmitForReview() {
    updateOffer(offer!.id, { status: 'Under Review', updatedAt: new Date().toISOString() })
    toast.success('Offer submitted for review', {
      description: 'The LoyalX team typically responds within 1-2 business days.',
    })
  }

  function handleArchive() {
    updateOffer(offer!.id, { status: 'Archived', updatedAt: new Date().toISOString() })
    toast('Offer archived')
  }

  function handleUnarchive() {
    updateOffer(offer!.id, { status: 'Draft', updatedAt: new Date().toISOString() })
    toast('Offer restored to Draft')
  }

  function handleDelete() {
    const snapshot = offer!
    deleteOffer(snapshot.id)
    setDeleteOpen(false)
    toast(`Offer '${snapshot.name}' deleted`, {
      action: {
        label: 'Undo',
        onClick: () => {
          addOffer(snapshot)
          toast.success(`Restored '${snapshot.name}'`)
        },
      },
    })
    navigate('/offers')
  }

  const revenuePerRedemption = offer.basePointsCost * (1 - offer.commissionPercent / 100)

  return (
    <PageContainer>
      <div className="mb-4">
        <Button variant="ghost" size="sm" asChild>
          <Link to="/offers">
            <ArrowLeft />
            Back to offers
          </Link>
        </Button>
      </div>

      {/* Header */}
      <div className="flex items-start justify-between gap-4 mb-6">
        <div className="min-w-0 flex items-start gap-3">
          {offer.imageUrl ? (
            <img
              src={offer.imageUrl}
              alt={offer.name}
              className="size-14 rounded-md border border-border object-cover shrink-0 mt-1"
            />
          ) : (
            <div className="size-14 rounded-md border border-border bg-muted flex items-center justify-center shrink-0 mt-1">
              <Gift className="size-6 text-muted-foreground" />
            </div>
          )}
          <div className="min-w-0">
            <div className="flex items-center gap-3 flex-wrap">
              <h1 className="text-2xl font-semibold tracking-tight">{offer.name}</h1>
              <StatusBadge status={offer.status} />
              <Badge variant="outline" className="text-xs">{offer.category}</Badge>
              <Badge variant="secondary" className="text-xs">{offer.commissionPercent}% commission</Badge>
            </div>
            {offer.description && (
              <p className="text-sm text-muted-foreground mt-1 max-w-2xl">{offer.description}</p>
            )}
          </div>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          {(offer.status === 'Draft' || offer.status === 'Rejected') && (
            <Button variant="outline" size="sm" asChild>
              <Link to={`/offers/${offer.id}/edit`}>
                <Pencil />
                Edit
              </Link>
            </Button>
          )}
          {offer.status === 'Draft' && (
            <Button size="sm" onClick={handleSubmitForReview}>
              <Send />
              Submit for Review
            </Button>
          )}
          {offer.status === 'Rejected' && (
            <Button size="sm" onClick={handleSubmitForReview}>
              <Send />
              Resubmit
            </Button>
          )}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon-sm">
                <MoreHorizontal />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              {offer.status === 'Archived' ? (
                <DropdownMenuItem onClick={handleUnarchive}>Restore to Draft</DropdownMenuItem>
              ) : (
                <DropdownMenuItem onClick={handleArchive}>
                  <Archive />
                  Archive
                </DropdownMenuItem>
              )}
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

      {/* Rejection reason banner */}
      {offer.status === 'Rejected' && offer.reviewNote && (
        <div className="mb-6 rounded-lg border border-destructive/30 bg-[var(--color-danger-50)] p-4 flex items-start gap-3">
          <AlertTriangle className="size-4 text-destructive shrink-0 mt-0.5" />
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-destructive">Review note from LoyalX team</p>
            <p className="text-sm text-destructive/90 mt-1">{offer.reviewNote}</p>
          </div>
        </div>
      )}

      {/* Under review banner */}
      {offer.status === 'Under Review' && (
        <div className="mb-6 rounded-lg border border-warning/30 bg-[var(--color-warning-subtle)] p-3 flex items-start gap-3">
          <div className="size-2 rounded-full bg-warning animate-pulse mt-1.5 shrink-0" />
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-[var(--color-warning-700)]">
              Under review by the LoyalX team
            </p>
            <p className="text-xs text-[var(--color-warning-700)]/80 mt-0.5">
              Typical response time: 1-2 business days. You'll get a notification when there's an
              update.
            </p>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-6">
        <div className="space-y-4 min-w-0">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Pricing & commission</CardTitle>
            </CardHeader>
            <CardContent className="divide-y divide-border">
              <MetaRow
                label="Base points cost"
                value={
                  <span className="font-mono font-medium tabular-nums">
                    {formatPoints(offer.basePointsCost)} pts
                  </span>
                }
              />
              <MetaRow
                label="Commission rate"
                value={<span className="font-mono tabular-nums">{offer.commissionPercent}%</span>}
              />
              <MetaRow
                label="Your value per redemption"
                value={
                  <span className="font-mono tabular-nums text-success font-medium">
                    {formatPoints(Math.round(revenuePerRedemption))} pts
                  </span>
                }
              />
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-base">Fulfillment</CardTitle>
              <CardDescription>How members receive this offer.</CardDescription>
            </CardHeader>
            <CardContent className="divide-y divide-border">
              <MetaRow label="Fulfillment type" value={offer.fulfillment} />
              <MetaRow label="Category" value={offer.category} />
              {offer.rating && (
                <MetaRow
                  label="Marketplace rating"
                  value={
                    <span className="flex items-center gap-1">
                      <span className="font-mono tabular-nums">★ {offer.rating}</span>
                    </span>
                  }
                />
              )}
            </CardContent>
          </Card>

          {offer.termsAndConditions && (
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Terms & conditions</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground whitespace-pre-wrap">
                  {offer.termsAndConditions}
                </p>
              </CardContent>
            </Card>
          )}

          <Card>
            <CardHeader>
              <CardTitle className="text-base">Metadata</CardTitle>
            </CardHeader>
            <CardContent className="divide-y divide-border">
              <MetaRow label="Created" value={formatDateTime(offer.createdAt)} />
              {offer.updatedAt && (
                <MetaRow label="Last updated" value={formatDateTime(offer.updatedAt)} />
              )}
              <MetaRow label="Offer ID" value={<TruncatedId id={offer.id} length={24} />} />
            </CardContent>
          </Card>
        </div>

        {/* Right rail: marketplace preview */}
        <div className="lg:sticky lg:top-20 h-fit space-y-3">
          <p className="text-xs font-medium tracking-widest text-muted-foreground uppercase">
            Marketplace preview
          </p>
          <Card className="overflow-hidden">
            {offer.imageUrl ? (
              <img src={offer.imageUrl} alt={offer.name} className="w-full aspect-video object-cover" />
            ) : (
              <div className="w-full aspect-video bg-surface-muted flex items-center justify-center border-b border-border">
                <Gift className="size-8 text-muted-foreground" />
              </div>
            )}
            <CardContent className="p-4">
              <p className="text-[10px] font-medium text-muted-foreground tracking-wide uppercase">
                bata Bangladesh · {offer.category}
              </p>
              <h3 className="text-base font-semibold mt-0.5">{offer.name}</h3>
              {offer.description && (
                <p className="text-xs text-muted-foreground mt-1 line-clamp-2">
                  {offer.description}
                </p>
              )}
              <div className="flex items-center justify-between mt-4 pt-3 border-t border-border">
                <span className="text-lg font-semibold tabular-nums">
                  {formatPoints(offer.basePointsCost)} pts
                </span>
                <Button size="sm">Import</Button>
              </div>
            </CardContent>
          </Card>
          <p className="text-[10px] text-muted-foreground text-center">
            How tenants will see this offer in the marketplace.
          </p>
        </div>
      </div>

      {/* Delete confirmation */}
      <Dialog open={deleteOpen} onOpenChange={setDeleteOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Delete '{offer.name}'?</DialogTitle>
            <DialogDescription>
              This will permanently remove the offer. Any tenants who imported this offer will keep
              their copies, but new imports will not be possible.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={() => setDeleteOpen(false)}>
              Cancel
            </Button>
            <Button variant="destructive" onClick={handleDelete}>
              Delete offer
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
