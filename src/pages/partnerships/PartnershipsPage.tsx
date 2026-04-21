import { useMemo, useState } from 'react'
import { Handshake, Check, X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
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
import { PARTNERSHIPS, PARTNER_PARTNERSHIPS } from '@/fixtures'
import { useAuth } from '@/stores/auth-store'
import { formatDate } from '@/lib/format'

export function PartnershipsPage() {
  const role = useAuth((s) => s.role)
  if (role === 'partner') {
    return <PartnerViewPartnerships />
  }
  return <TenantViewPartnerships />
}

// ───────────────────────────────────────────────────────
// Tenant view — partners that serve them
// ───────────────────────────────────────────────────────
const TENANT_STATUSES = ['All', 'Approved', 'Pending', 'Rejected'] as const

function TenantViewPartnerships() {
  const [query, setQuery] = useState('')
  const [status, setStatus] = useState<string>('All')

  const filtered = useMemo(() => {
    let results = PARTNERSHIPS
    if (status !== 'All') results = results.filter((p) => p.status === status)
    if (query) {
      const q = query.toLowerCase()
      results = results.filter((p) => p.partnerName.toLowerCase().includes(q))
    }
    return results
  }, [query, status])

  return (
    <PageContainer>
      <PageHeader
        title="Partnerships"
        description="Partners who serve your loyalty program. Approve incoming requests to import their offers."
      />
      <FilterBar>
        <SearchInput
          value={query}
          onChange={setQuery}
          placeholder="Search partners"
          className="w-64"
        />
        <Select value={status} onValueChange={setStatus}>
          <SelectTrigger className="w-36">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {TENANT_STATUSES.map((s) => (
              <SelectItem key={s} value={s}>
                {s}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <div className="ml-auto text-xs text-muted-foreground">
          {filtered.length} of {PARTNERSHIPS.length}
        </div>
      </FilterBar>

      {filtered.length === 0 ? (
        <EmptyState
          icon={Handshake}
          title="No partnerships match your filters"
          description="Approved partners will appear here once they accept your partnership requests."
        />
      ) : (
        <div className="rounded-lg border border-border bg-card overflow-hidden">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Partner</TableHead>
                <TableHead>Type</TableHead>
                <TableHead>Commission</TableHead>
                <TableHead>Billing cycle</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Created</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.map((p) => (
                <TableRow key={p.id} className="hover:bg-muted/50">
                  <TableCell className="font-medium">{p.partnerName}</TableCell>
                  <TableCell className="text-muted-foreground text-sm">{p.partnerType}</TableCell>
                  <TableCell className="tabular-nums font-medium">{p.commission}</TableCell>
                  <TableCell className="text-muted-foreground text-sm">{p.billingCycle}</TableCell>
                  <TableCell>
                    <StatusBadge status={p.status} />
                  </TableCell>
                  <TableCell className="text-muted-foreground text-xs">
                    {formatDate(p.createdAt)}
                  </TableCell>
                  <TableCell className="text-right">
                    {p.status === 'Pending' ? (
                      <div className="flex items-center justify-end gap-1">
                        <Button
                          variant="outline"
                          size="xs"
                          onClick={() =>
                            toast.success(`Approved partnership with ${p.partnerName}`)
                          }
                        >
                          <Check />
                          Approve
                        </Button>
                        <Button
                          variant="ghost"
                          size="xs"
                          onClick={() => toast(`Rejected request from ${p.partnerName}`)}
                        >
                          <X />
                          Reject
                        </Button>
                      </div>
                    ) : (
                      <span className="text-xs text-muted-foreground">—</span>
                    )}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      )}
    </PageContainer>
  )
}

// ───────────────────────────────────────────────────────
// Partner view — tenants importing their offers
// ───────────────────────────────────────────────────────
const PARTNER_STATUSES = ['All', 'Active', 'Paused', 'Ended'] as const

function PartnerViewPartnerships() {
  const [query, setQuery] = useState('')
  const [status, setStatus] = useState<string>('All')

  const filtered = useMemo(() => {
    let results = PARTNER_PARTNERSHIPS
    if (status !== 'All') results = results.filter((p) => p.status === status)
    if (query) {
      const q = query.toLowerCase()
      results = results.filter((p) => p.tenantName.toLowerCase().includes(q))
    }
    return results
  }, [query, status])

  const totalImports = PARTNER_PARTNERSHIPS.reduce((sum, p) => sum + p.offersImportedCount, 0)
  const totalRedemptions = PARTNER_PARTNERSHIPS.reduce((sum, p) => sum + p.totalRedemptions, 0)

  return (
    <PageContainer>
      <PageHeader
        title="Partnerships"
        description="Tenants who have imported your offers. Each partnership unlocks your marketplace catalog for their members."
      />

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-6">
        <StatCard label="Active partnerships" value={PARTNER_PARTNERSHIPS.filter((p) => p.status === 'Active').length} />
        <StatCard label="Total offers imported" value={totalImports} />
        <StatCard label="Total redemptions" value={totalRedemptions} />
      </div>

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
            {PARTNER_STATUSES.map((s) => (
              <SelectItem key={s} value={s}>
                {s}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <div className="ml-auto text-xs text-muted-foreground">
          {filtered.length} of {PARTNER_PARTNERSHIPS.length}
        </div>
      </FilterBar>

      {filtered.length === 0 ? (
        <EmptyState
          icon={Handshake}
          title="No partnerships yet"
          description="Tenants who import your offers will appear here. Check the Invitations page for new partnership requests."
        />
      ) : (
        <div className="rounded-lg border border-border bg-card overflow-hidden">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Tenant</TableHead>
                <TableHead>Category</TableHead>
                <TableHead className="text-right">Offers imported</TableHead>
                <TableHead className="text-right">Redemptions</TableHead>
                <TableHead className="text-right">Commission</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Since</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.map((p) => (
                <TableRow key={p.id} className="hover:bg-muted/50">
                  <TableCell className="font-medium">{p.tenantName}</TableCell>
                  <TableCell className="text-muted-foreground text-sm">
                    {p.tenantCategory}
                  </TableCell>
                  <TableCell className="text-right tabular-nums">
                    {p.offersImportedCount}
                  </TableCell>
                  <TableCell className="text-right tabular-nums font-medium">
                    {p.totalRedemptions}
                  </TableCell>
                  <TableCell className="text-right tabular-nums">
                    {p.commissionPercent}%
                  </TableCell>
                  <TableCell>
                    <StatusBadge status={p.status} />
                  </TableCell>
                  <TableCell className="text-muted-foreground text-xs">
                    {formatDate(p.startedAt)}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      )}
    </PageContainer>
  )
}

function StatCard({ label, value }: { label: string; value: number }) {
  return (
    <div className="rounded-lg border border-border bg-card p-4">
      <p className="text-xs font-medium text-muted-foreground tracking-wide uppercase">{label}</p>
      <p className="text-2xl font-semibold tabular-nums mt-1">{value}</p>
    </div>
  )
}
