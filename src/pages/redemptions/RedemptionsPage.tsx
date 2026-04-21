import { useMemo, useState } from 'react'
import { Download, ArrowLeftRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { PageContainer, PageHeader } from '@/components/prototype/PagePlaceholder'
import { StatusBadge } from '@/components/prototype/StatusBadge'
import { TruncatedId } from '@/components/prototype/TruncatedId'
import { EmptyState } from '@/components/prototype/EmptyState'
import { FilterBar, SearchInput } from '@/components/prototype/Filters'
import { REDEMPTIONS } from '@/fixtures'
import { formatDateTime, formatPoints } from '@/lib/format'

const STATUSES = ['All', 'Pending', 'Completed', 'Cancelled', 'Failed'] as const

export function RedemptionsPage() {
  const [query, setQuery] = useState('')
  const [status, setStatus] = useState<string>('All')

  const filtered = useMemo(() => {
    let results = REDEMPTIONS
    if (status !== 'All') results = results.filter((r) => r.status === status)
    if (query) {
      const q = query.toLowerCase()
      results = results.filter(
        (r) => r.userName.toLowerCase().includes(q) || r.rewardName.toLowerCase().includes(q)
      )
    }
    return results
  }, [query, status])

  return (
    <PageContainer>
      <PageHeader
        title="Redemptions"
        description="All redemption transactions in your loyalty program"
        actions={
          <Button variant="outline" size="sm">
            <Download />
            Export
          </Button>
        }
      />

      <FilterBar>
        <SearchInput
          value={query}
          onChange={setQuery}
          placeholder="Search by user or reward"
          className="w-72"
        />
        <Select value={status} onValueChange={setStatus}>
          <SelectTrigger className="w-40">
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
          {filtered.length} of {REDEMPTIONS.length}
        </div>
      </FilterBar>

      {filtered.length === 0 ? (
        <EmptyState
          icon={ArrowLeftRight}
          title="No redemptions match your filters"
          description="Try clearing the search or changing the status filter."
        />
      ) : (
        <div className="rounded-lg border border-border bg-card overflow-hidden">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>ID</TableHead>
                <TableHead>User</TableHead>
                <TableHead>Reward</TableHead>
                <TableHead>Fulfillment</TableHead>
                <TableHead className="text-right">Points</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Date</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.map((r) => (
                <TableRow key={r.id} className="hover:bg-muted/50 cursor-pointer">
                  <TableCell>
                    <TruncatedId id={r.id} />
                  </TableCell>
                  <TableCell className="font-medium">{r.userName}</TableCell>
                  <TableCell className="text-muted-foreground">{r.rewardName}</TableCell>
                  <TableCell className="text-muted-foreground text-xs">{r.fulfillment}</TableCell>
                  <TableCell className="text-right tabular-nums">
                    −{formatPoints(r.pointsSpent)}
                  </TableCell>
                  <TableCell>
                    <StatusBadge status={r.status} />
                  </TableCell>
                  <TableCell className="text-muted-foreground text-xs">
                    {formatDateTime(r.date)}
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
