import { useMemo, useState } from 'react'
import { Download, ScrollText, ChevronRight } from 'lucide-react'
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
import { AUDIT_LOGS } from '@/fixtures'
import { formatDateTime } from '@/lib/format'

const ENTITIES = ['All', 'Redemption', 'Reward', 'Partnership', 'Event', 'Program', 'Tier'] as const

export function AuditLogsPage() {
  const [query, setQuery] = useState('')
  const [entity, setEntity] = useState<string>('All')

  const filtered = useMemo(() => {
    let results = AUDIT_LOGS
    if (entity !== 'All') results = results.filter((e) => e.entity === entity)
    if (query) {
      const q = query.toLowerCase()
      results = results.filter(
        (e) =>
          e.action.toLowerCase().includes(q) ||
          (e.actor?.toLowerCase().includes(q) ?? false) ||
          e.ip.includes(q)
      )
    }
    return results
  }, [query, entity])

  return (
    <PageContainer>
      <PageHeader
        title="Audit Logs"
        description="Immutable activity trail — who did what and when"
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
          placeholder="Search by action, actor, or IP"
          className="w-72"
        />
        <Select value={entity} onValueChange={setEntity}>
          <SelectTrigger className="w-40">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {ENTITIES.map((e) => (
              <SelectItem key={e} value={e}>
                {e === 'All' ? 'All entities' : e}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <div className="ml-auto text-xs text-muted-foreground">
          {filtered.length} {filtered.length === 1 ? 'event' : 'events'}
        </div>
      </FilterBar>

      {filtered.length === 0 ? (
        <EmptyState icon={ScrollText} title="No audit events match your filters" />
      ) : (
        <div className="rounded-lg border border-border bg-card overflow-hidden">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Actor</TableHead>
                <TableHead>Action</TableHead>
                <TableHead>Entity</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>IP / Browser</TableHead>
                <TableHead>Timestamp</TableHead>
                <TableHead className="w-8"></TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.map((e) => (
                <TableRow key={e.id} className="hover:bg-muted/50 cursor-pointer">
                  <TableCell>
                    {e.actor ? (
                      <span className="text-sm">{e.actor}</span>
                    ) : (
                      <span className="text-xs text-muted-foreground italic">anonymous</span>
                    )}
                  </TableCell>
                  <TableCell className="font-mono text-xs">{e.action}</TableCell>
                  <TableCell className="text-muted-foreground text-sm">{e.entity}</TableCell>
                  <TableCell>
                    <StatusBadge status={e.status} />
                  </TableCell>
                  <TableCell className="text-muted-foreground text-xs">
                    <div>{e.ip}</div>
                    <div className="text-[10px]">{e.browser}</div>
                  </TableCell>
                  <TableCell className="text-muted-foreground text-xs">
                    {formatDateTime(e.timestamp)}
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
