import { useMemo, useState } from 'react'
import { Plus, Gift, ChevronRight } from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom'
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
import { PageContainer, PageHeader } from '@/components/prototype/PagePlaceholder'
import { StatusBadge } from '@/components/prototype/StatusBadge'
import { EmptyState } from '@/components/prototype/EmptyState'
import { FilterBar, SearchInput } from '@/components/prototype/Filters'
import { useEntities } from '@/stores/entity-store'
import { formatDate, formatPoints } from '@/lib/format'

const STATUSES = ['All', 'Draft', 'Under Review', 'Approved', 'Rejected', 'Archived'] as const

export function OffersListPage() {
  const [query, setQuery] = useState('')
  const [status, setStatus] = useState<string>('All')
  const navigate = useNavigate()
  const offers = useEntities((s) => s.offers)

  const filtered = useMemo(() => {
    let results = offers
    if (status !== 'All') results = results.filter((o) => o.status === status)
    if (query) {
      const q = query.toLowerCase()
      results = results.filter(
        (o) => o.name.toLowerCase().includes(q) || o.category.toLowerCase().includes(q)
      )
    }
    return results
  }, [offers, query, status])

  const approvedCount = offers.filter((o) => o.status === 'Approved').length
  const reviewCount = offers.filter((o) => o.status === 'Under Review').length

  return (
    <PageContainer>
      <PageHeader
        title="Offers"
        description="Your offer catalog. Approved offers appear in the LoyalX marketplace."
        actions={
          <Button size="sm" asChild>
            <Link to="/offers/new">
              <Plus />
              New Offer
            </Link>
          </Button>
        }
      />

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-6">
        <StatCard label="Approved" value={approvedCount} />
        <StatCard label="Under review" value={reviewCount} />
        <StatCard label="Total offers" value={offers.length} />
      </div>

      <FilterBar>
        <SearchInput
          value={query}
          onChange={setQuery}
          placeholder="Search offers"
          className="w-72"
        />
        <Select value={status} onValueChange={setStatus}>
          <SelectTrigger className="w-44">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {STATUSES.map((s) => (
              <SelectItem key={s} value={s}>
                {s === 'All' ? 'All statuses' : s}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <div className="ml-auto text-xs text-muted-foreground">
          {filtered.length} of {offers.length}
        </div>
      </FilterBar>

      {filtered.length === 0 ? (
        <EmptyState
          icon={Gift}
          title="No offers yet"
          description="Create your first offer to list in the LoyalX marketplace. Approved offers can be imported by tenants as rewards for their members."
          action={
            <Button size="sm" asChild>
              <Link to="/offers/new">
                <Plus />
                Create Offer
              </Link>
            </Button>
          }
        />
      ) : (
        <div className="rounded-lg border border-border bg-card overflow-hidden">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Offer</TableHead>
                <TableHead>Category</TableHead>
                <TableHead className="text-right">Base points</TableHead>
                <TableHead className="text-right">Commission</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Created</TableHead>
                <TableHead className="w-8"></TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.map((o) => (
                <TableRow
                  key={o.id}
                  className="hover:bg-muted/50 cursor-pointer"
                  onClick={() => navigate(`/offers/${o.id}`)}
                >
                  <TableCell>
                    <p className="font-medium">{o.name}</p>
                    <p className="text-xs text-muted-foreground mt-0.5 line-clamp-1 max-w-md">
                      {o.description}
                    </p>
                  </TableCell>
                  <TableCell className="text-muted-foreground text-sm">{o.category}</TableCell>
                  <TableCell className="text-right tabular-nums">
                    {formatPoints(o.basePointsCost)}
                  </TableCell>
                  <TableCell className="text-right tabular-nums">
                    {o.commissionPercent}%
                  </TableCell>
                  <TableCell>
                    <StatusBadge status={o.status} />
                  </TableCell>
                  <TableCell className="text-muted-foreground text-xs">
                    {formatDate(o.createdAt)}
                  </TableCell>
                  <TableCell>
                    <ChevronRight className="size-3.5 text-muted-foreground" />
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
