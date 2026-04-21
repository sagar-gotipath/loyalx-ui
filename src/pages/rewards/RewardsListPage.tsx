import { Plus, Layers, Eye, Archive, MoreHorizontal, Code2 } from 'lucide-react'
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
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip'
import { toast } from 'sonner'
import { PageContainer, PageHeader } from '@/components/prototype/PagePlaceholder'
import { StatusBadge } from '@/components/prototype/StatusBadge'
import { EmptyState } from '@/components/prototype/EmptyState'
import { useEntities } from '@/stores/entity-store'
import { formatDate, formatPoints } from '@/lib/format'

export function RewardsListPage() {
  const navigate = useNavigate()
  const REWARDS = useEntities((s) => s.rewards)
  return (
    <PageContainer>
      <PageHeader
        title="Rewards"
        description="Manage tenant reward catalog items and SKUs"
        actions={
          <Button size="sm" asChild>
            <Link to="/rewards/new">
              <Plus />
              New Reward
            </Link>
          </Button>
        }
      />

      {REWARDS.length === 0 ? (
        <EmptyState
          icon={Layers}
          title="Your reward catalog is empty"
          description="Add rewards for your members to redeem their points."
          action={
            <Button size="sm" asChild>
              <Link to="/rewards/new">
                <Plus />
                Create Reward
              </Link>
            </Button>
          }
        />
      ) : (
        <div className="rounded-lg border border-border bg-card overflow-hidden">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Reward</TableHead>
                <TableHead>Type</TableHead>
                <TableHead className="text-right">Points Cost</TableHead>
                <TableHead className="text-right">Stock</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Created</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {REWARDS.map((r) => (
                <TableRow
                  key={r.id}
                  className="hover:bg-muted/50 cursor-pointer"
                  onClick={() => navigate(`/rewards/${r.id}`)}
                >
                  <TableCell className="font-medium">{r.name}</TableCell>
                  <TableCell className="text-muted-foreground text-sm">{r.type}</TableCell>
                  <TableCell className="text-right tabular-nums">
                    {formatPoints(r.pointsCost)}
                  </TableCell>
                  <TableCell className="text-right tabular-nums">
                    {r.stock === null ? '∞' : formatPoints(r.stock)}
                  </TableCell>
                  <TableCell>
                    <StatusBadge status={r.status} />
                  </TableCell>
                  <TableCell className="text-muted-foreground text-xs">
                    {formatDate(r.createdAt)}
                  </TableCell>
                  <TableCell className="text-right" onClick={(e) => e.stopPropagation()}>
                    <div className="flex items-center justify-end gap-0.5">
                      <Tooltip>
                        <TooltipTrigger asChild>
                          <Button
                            variant="ghost"
                            size="icon-sm"
                            onClick={() => navigate(`/rewards/${r.id}`)}
                          >
                            <Eye />
                          </Button>
                        </TooltipTrigger>
                        <TooltipContent>View</TooltipContent>
                      </Tooltip>
                      <Tooltip>
                        <TooltipTrigger asChild>
                          <Button
                            variant="ghost"
                            size="icon-sm"
                            onClick={() => navigate('/voucher-codes')}
                          >
                            <Code2 />
                          </Button>
                        </TooltipTrigger>
                        <TooltipContent>Voucher codes</TooltipContent>
                      </Tooltip>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="icon-sm">
                            <MoreHorizontal />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem>Edit</DropdownMenuItem>
                          <DropdownMenuItem>Duplicate</DropdownMenuItem>
                          <DropdownMenuItem
                            onClick={() => toast('Reward unpublished')}
                          >
                            {r.status === 'Published' ? 'Unpublish' : 'Publish'}
                          </DropdownMenuItem>
                          <DropdownMenuItem>
                            <Archive />
                            Archive
                          </DropdownMenuItem>
                          <DropdownMenuItem className="text-destructive focus:text-destructive">
                            Delete
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </div>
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
