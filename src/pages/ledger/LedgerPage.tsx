import { useMemo, useState } from 'react'
import { Download, Sliders, BookOpen } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { PageContainer, PageHeader } from '@/components/prototype/PagePlaceholder'
import { TruncatedId } from '@/components/prototype/TruncatedId'
import { EmptyState } from '@/components/prototype/EmptyState'
import { FilterBar, SearchInput } from '@/components/prototype/Filters'
import { cn } from '@/lib/utils'
import { LEDGER } from '@/fixtures'
import { formatDateTime, formatPoints, formatSignedPoints } from '@/lib/format'

const TYPE_COLORS = {
  Earn: 'text-success',
  Redeem: 'text-destructive',
  Expire: 'text-muted-foreground',
  Adjust: 'text-info',
} as const

export function LedgerPage() {
  const [query, setQuery] = useState('')

  const filtered = useMemo(() => {
    if (!query) return LEDGER
    const q = query.toLowerCase()
    return LEDGER.filter(
      (e) =>
        e.accountName.toLowerCase().includes(q) ||
        e.accountId.toLowerCase().includes(q) ||
        (e.event?.toLowerCase().includes(q) ?? false)
    )
  }, [query])

  const summary = useMemo(() => {
    const earned = LEDGER.filter((e) => e.type === 'Earn').reduce((s, e) => s + e.points, 0)
    const redeemed = LEDGER.filter((e) => e.type === 'Redeem').reduce((s, e) => s + Math.abs(e.points), 0)
    const expired = LEDGER.filter((e) => e.type === 'Expire').reduce((s, e) => s + Math.abs(e.points), 0)
    const adjusted = LEDGER.filter((e) => e.type === 'Adjust').reduce((s, e) => s + e.points, 0)
    return { earned, redeemed, expired, adjusted }
  }, [])

  return (
    <PageContainer>
      <PageHeader
        title="Ledger"
        description="Immutable transaction ledger — earn, redeem, expire, adjust"
        actions={
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm">
              <Download />
              Export CSV
            </Button>
            <Button size="sm">
              <Sliders />
              Adjust Balance
            </Button>
          </div>
        }
      />

      <Tabs defaultValue="entries">
        <TabsList>
          <TabsTrigger value="entries">Entries</TabsTrigger>
          <TabsTrigger value="summary">Summary</TabsTrigger>
        </TabsList>

        <TabsContent value="entries" className="mt-4">
          <FilterBar>
            <SearchInput
              value={query}
              onChange={setQuery}
              placeholder="Filter by account or event"
              className="w-80"
            />
            <div className="ml-auto text-xs text-muted-foreground">
              {filtered.length} {filtered.length === 1 ? 'entry' : 'entries'}
            </div>
          </FilterBar>

          {filtered.length === 0 ? (
            <EmptyState icon={BookOpen} title="No ledger entries match your filter" />
          ) : (
            <div className="rounded-lg border border-border bg-card overflow-hidden">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>ID</TableHead>
                    <TableHead>Account</TableHead>
                    <TableHead>Type</TableHead>
                    <TableHead>Event</TableHead>
                    <TableHead className="text-right">Points</TableHead>
                    <TableHead className="text-right">Balance After</TableHead>
                    <TableHead>Date</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filtered.map((e) => (
                    <TableRow key={e.id} className="hover:bg-muted/50">
                      <TableCell>
                        <TruncatedId id={e.id} />
                      </TableCell>
                      <TableCell>
                        <div className="font-medium">{e.accountName}</div>
                        <TruncatedId id={e.accountId} showCopy={false} className="text-[10px]" />
                      </TableCell>
                      <TableCell>
                        <span className={cn('text-xs font-medium', TYPE_COLORS[e.type])}>
                          {e.type}
                        </span>
                      </TableCell>
                      <TableCell className="text-muted-foreground font-mono text-xs">
                        {e.event ?? '—'}
                      </TableCell>
                      <TableCell
                        className={cn(
                          'text-right tabular-nums font-medium',
                          e.points > 0 ? 'text-success' : 'text-destructive'
                        )}
                      >
                        {formatSignedPoints(e.points)}
                      </TableCell>
                      <TableCell className="text-right tabular-nums text-muted-foreground">
                        {formatPoints(e.balanceAfter)}
                      </TableCell>
                      <TableCell className="text-muted-foreground text-xs">
                        {formatDateTime(e.date)}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          )}
        </TabsContent>

        <TabsContent value="summary" className="mt-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <Card>
              <CardHeader className="pb-2">
                <CardDescription>Total Earned</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-3xl font-semibold tabular-nums text-success">
                  +{formatPoints(summary.earned)}
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-2">
                <CardDescription>Total Redeemed</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-3xl font-semibold tabular-nums text-destructive">
                  −{formatPoints(summary.redeemed)}
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-2">
                <CardDescription>Expired</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-3xl font-semibold tabular-nums text-muted-foreground">
                  −{formatPoints(summary.expired)}
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-2">
                <CardDescription>Adjustments</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-3xl font-semibold tabular-nums text-info">
                  {formatSignedPoints(summary.adjusted)}
                </p>
              </CardContent>
            </Card>
          </div>

          <Card className="mt-4">
            <CardHeader>
              <CardTitle className="text-base">Health Metrics</CardTitle>
            </CardHeader>
            <CardContent className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div>
                <p className="text-xs text-muted-foreground">Burn rate</p>
                <p className="text-2xl font-semibold tabular-nums mt-1">
                  {((summary.redeemed / summary.earned) * 100).toFixed(1)}%
                </p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Breakage rate</p>
                <p className="text-2xl font-semibold tabular-nums mt-1">
                  {((summary.expired / summary.earned) * 100).toFixed(1)}%
                </p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Net liability</p>
                <p className="text-2xl font-semibold tabular-nums mt-1">
                  {formatPoints(
                    summary.earned - summary.redeemed - summary.expired + summary.adjusted
                  )}{' '}
                  pts
                </p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </PageContainer>
  )
}
