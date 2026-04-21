import { useMemo, useState } from 'react'
import { Mail, Check, X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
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
import type { PartnerInvitation } from '@/fixtures'
import { formatRelative } from '@/lib/format'

const STATUSES = ['All', 'Pending', 'Accepted', 'Declined'] as const

export function InvitationsPage() {
  const [query, setQuery] = useState('')
  const [status, setStatus] = useState<string>('All')
  const [declining, setDeclining] = useState<PartnerInvitation | null>(null)
  const [declineReason, setDeclineReason] = useState('')

  const invitations = useEntities((s) => s.invitations)
  const offers = useEntities((s) => s.offers)
  const updateInvitation = useEntities((s) => s.updateInvitation)

  const filtered = useMemo(() => {
    let results = invitations
    if (status !== 'All') results = results.filter((i) => i.status === status)
    if (query) {
      const q = query.toLowerCase()
      results = results.filter((i) => i.tenantName.toLowerCase().includes(q))
    }
    return results
  }, [invitations, query, status])

  const pendingCount = invitations.filter((i) => i.status === 'Pending').length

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
        title="Invitations"
        description="Partnership requests from tenants who want to offer your rewards to their members."
      />

      {pendingCount > 0 && (
        <div className="mb-6 rounded-lg border border-border bg-surface-muted p-4 flex items-center gap-3">
          <div className="size-8 rounded-md bg-foreground text-background flex items-center justify-center shrink-0">
            <Mail className="size-4" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium">
              {pendingCount} pending {pendingCount === 1 ? 'invitation' : 'invitations'}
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
                      <p className="text-muted-foreground uppercase tracking-wide">
                        Received
                      </p>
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
