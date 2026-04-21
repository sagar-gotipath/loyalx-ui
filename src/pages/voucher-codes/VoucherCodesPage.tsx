import { useMemo, useState } from 'react'
import { Upload, Trash2, Clock, Ticket } from 'lucide-react'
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
import { VOUCHER_CODES } from '@/fixtures'
import { formatDate } from '@/lib/format'

const STATUSES = ['All', 'Available', 'Assigned', 'Redeemed', 'Expired'] as const

export function VoucherCodesPage() {
  const [query, setQuery] = useState('')
  const [status, setStatus] = useState<string>('All')

  const filtered = useMemo(() => {
    let results = VOUCHER_CODES
    if (status !== 'All') results = results.filter((v) => v.status === status)
    if (query) {
      const q = query.toLowerCase()
      results = results.filter(
        (v) =>
          v.code.toLowerCase().includes(q) ||
          v.rewardName.toLowerCase().includes(q) ||
          (v.assignedTo?.toLowerCase().includes(q) ?? false)
      )
    }
    return results
  }, [query, status])

  const availableCount = VOUCHER_CODES.filter((v) => v.status === 'Available').length

  return (
    <PageContainer>
      <PageHeader
        title="Voucher Codes"
        description="Manage pre-generated voucher codes for rewards"
        actions={
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => toast('Expired all unused codes', { description: '0 codes affected' })}
            >
              <Clock />
              Expire All
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() =>
                toast('Deleted unused codes', { description: `${availableCount} codes removed` })
              }
            >
              <Trash2 />
              Delete Unused
            </Button>
            <Button size="sm" onClick={() => toast.info('Bulk upload coming in Phase 5')}>
              <Upload />
              Bulk Upload
            </Button>
          </div>
        }
      />

      <FilterBar>
        <SearchInput
          value={query}
          onChange={setQuery}
          placeholder="Search by code, reward, or user"
          className="w-80"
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
          {availableCount} available / {VOUCHER_CODES.length} total
        </div>
      </FilterBar>

      {filtered.length === 0 ? (
        <EmptyState icon={Ticket} title="No voucher codes match your filters" />
      ) : (
        <div className="rounded-lg border border-border bg-card overflow-hidden">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Code</TableHead>
                <TableHead>Reward</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Assigned To</TableHead>
                <TableHead>Created</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.map((v) => (
                <TableRow key={v.id} className="hover:bg-muted/50">
                  <TableCell>
                    <code className="font-mono text-xs bg-muted px-1.5 py-0.5 rounded">
                      {v.code}
                    </code>
                  </TableCell>
                  <TableCell className="font-medium">{v.rewardName}</TableCell>
                  <TableCell>
                    <StatusBadge status={v.status} />
                  </TableCell>
                  <TableCell className="text-muted-foreground">
                    {v.assignedTo ?? '—'}
                  </TableCell>
                  <TableCell className="text-muted-foreground text-xs">
                    {formatDate(v.createdAt)}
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
