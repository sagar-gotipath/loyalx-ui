import { useMemo, useState } from 'react'
import { Download, BookOpen, AlertCircle, Calendar, Wallet } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader } from '@/components/ui/card'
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
import { SETTLEMENTS } from '@/fixtures'
import { formatDate, formatBDT } from '@/lib/format'

const STATUSES = ['All', 'Pending', 'Paid', 'Disputed'] as const

export function SettlementsPage() {
  const [query, setQuery] = useState('')
  const [status, setStatus] = useState<string>('All')

  const filtered = useMemo(() => {
    let results = SETTLEMENTS
    if (status !== 'All') results = results.filter((s) => s.status === status)
    if (query) {
      const q = query.toLowerCase()
      results = results.filter(
        (s) => s.tenantName.toLowerCase().includes(q) || s.cycleLabel.toLowerCase().includes(q)
      )
    }
    return results
  }, [query, status])

  const pendingAmount = SETTLEMENTS.filter((s) => s.status === 'Pending').reduce(
    (sum, s) => sum + s.commissionAmount,
    0
  )
  const paidYtd = SETTLEMENTS.filter((s) => s.status === 'Paid').reduce(
    (sum, s) => sum + s.commissionAmount,
    0
  )
  const disputedAmount = SETTLEMENTS.filter((s) => s.status === 'Disputed').reduce(
    (sum, s) => sum + s.commissionAmount,
    0
  )
  const nextSettlement = SETTLEMENTS.filter((s) => s.status === 'Pending')
    .sort((a, b) => a.expectedAt.localeCompare(b.expectedAt))[0]

  return (
    <PageContainer>
      <PageHeader
        title="Settlements"
        description="Commission cycles and payouts from your partner tenants."
        actions={
          <Button variant="outline" size="sm">
            <Download />
            Export CSV
          </Button>
        }
      />

      {/* Top summary */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <Card>
          <CardHeader className="pb-2">
            <CardDescription className="flex items-center gap-1.5">
              <Wallet className="size-3.5" />
              Due next cycle
            </CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-semibold tabular-nums">{formatBDT(pendingAmount)}</p>
            {nextSettlement && (
              <p className="text-xs text-muted-foreground mt-1">
                Expected {formatDate(nextSettlement.expectedAt)}
              </p>
            )}
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardDescription className="flex items-center gap-1.5">
              <BookOpen className="size-3.5" />
              Paid this year
            </CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-semibold tabular-nums">{formatBDT(paidYtd)}</p>
            <p className="text-xs text-muted-foreground mt-1">Across all settlement cycles</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardDescription className="flex items-center gap-1.5">
              <AlertCircle className="size-3.5" />
              In dispute
            </CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-semibold tabular-nums">{formatBDT(disputedAmount)}</p>
            <p className="text-xs text-muted-foreground mt-1">
              {SETTLEMENTS.filter((s) => s.status === 'Disputed').length} in dispute
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardDescription className="flex items-center gap-1.5">
              <Calendar className="size-3.5" />
              Payout schedule
            </CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-xl font-semibold">Monthly</p>
            <p className="text-xs text-muted-foreground mt-1">Paid on the 5th of each month</p>
          </CardContent>
        </Card>
      </div>

      <FilterBar>
        <SearchInput
          value={query}
          onChange={setQuery}
          placeholder="Search tenant or cycle"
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
          {filtered.length} of {SETTLEMENTS.length}
        </div>
      </FilterBar>

      {filtered.length === 0 ? (
        <EmptyState
          icon={Wallet}
          title="No settlements yet"
          description="Once tenants import your offers and members redeem them, settlements will appear here."
        />
      ) : (
        <div className="rounded-lg border border-border bg-card overflow-hidden">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Cycle</TableHead>
                <TableHead>Tenant</TableHead>
                <TableHead className="text-right">Redemptions</TableHead>
                <TableHead className="text-right">Gross</TableHead>
                <TableHead className="text-right">Your commission</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Date</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.map((s) => (
                <TableRow key={s.id} className="hover:bg-muted/50">
                  <TableCell className="font-medium">{s.cycleLabel}</TableCell>
                  <TableCell>{s.tenantName}</TableCell>
                  <TableCell className="text-right tabular-nums">{s.redemptionsCount}</TableCell>
                  <TableCell className="text-right tabular-nums text-muted-foreground">
                    {formatBDT(s.grossAmount)}
                  </TableCell>
                  <TableCell className="text-right tabular-nums font-medium">
                    {formatBDT(s.commissionAmount)}
                  </TableCell>
                  <TableCell>
                    <StatusBadge status={s.status} />
                  </TableCell>
                  <TableCell className="text-muted-foreground text-xs">
                    {s.paidAt ? `Paid ${formatDate(s.paidAt)}` : `Expected ${formatDate(s.expectedAt)}`}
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
