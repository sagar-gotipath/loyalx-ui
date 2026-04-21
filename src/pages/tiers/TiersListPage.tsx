import { Plus, Medal, RefreshCw, ChevronRight } from 'lucide-react'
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
import { toast } from 'sonner'
import { PageContainer, PageHeader } from '@/components/prototype/PagePlaceholder'
import { StatusBadge } from '@/components/prototype/StatusBadge'
import { EmptyState } from '@/components/prototype/EmptyState'
import { useEntities } from '@/stores/entity-store'
import { formatDate, formatPoints } from '@/lib/format'

export function TiersListPage() {
  const navigate = useNavigate()
  const TIERS = useEntities((s) => s.tiers)
  return (
    <PageContainer>
      <PageHeader
        title="Tiers"
        description="Configure tier rules, criteria, and member benefits"
        actions={
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() =>
                toast.info('Recalculating tiers', { description: 'All members will be re-evaluated' })
              }
            >
              <RefreshCw />
              Recalculate All
            </Button>
            <Button size="sm" asChild>
              <Link to="/tiers/new">
                <Plus />
                New Tier
              </Link>
            </Button>
          </div>
        }
      />

      {TIERS.length === 0 ? (
        <EmptyState
          icon={Medal}
          title="No tiers set up"
          description="Create tiers like Silver, Gold, and Platinum to segment your members."
        />
      ) : (
        <div className="rounded-lg border border-border bg-card overflow-hidden">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Tier</TableHead>
                <TableHead>Description</TableHead>
                <TableHead className="text-right">Level</TableHead>
                <TableHead className="text-right">Min Points</TableHead>
                <TableHead className="text-right">Max Points</TableHead>
                <TableHead className="text-right">Min Lifetime</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Created</TableHead>
                <TableHead className="w-8"></TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {TIERS.map((t) => (
                <TableRow
                  key={t.id}
                  className="hover:bg-muted/50 cursor-pointer"
                  onClick={() => navigate(`/tiers/${t.id}`)}
                >
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <span
                        className="size-3 rounded-sm border border-border shrink-0"
                        style={{ background: t.color ?? '#A3A3A3' }}
                      />
                      <span className="font-medium">{t.name}</span>
                    </div>
                  </TableCell>
                  <TableCell className="text-muted-foreground">{t.description}</TableCell>
                  <TableCell className="text-right tabular-nums">{t.priority}</TableCell>
                  <TableCell className="text-right tabular-nums">
                    {formatPoints(t.minPoints)}
                  </TableCell>
                  <TableCell className="text-right tabular-nums">
                    {t.maxPoints >= 999999 ? '∞' : formatPoints(t.maxPoints)}
                  </TableCell>
                  <TableCell className="text-right tabular-nums">
                    {formatPoints(t.minLifetimeEarned)}
                  </TableCell>
                  <TableCell>
                    <StatusBadge status={t.status} />
                  </TableCell>
                  <TableCell className="text-muted-foreground text-xs">
                    {formatDate(t.createdAt)}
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
