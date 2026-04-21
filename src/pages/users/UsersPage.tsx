import { useMemo, useState } from 'react'
import { Download, Users } from 'lucide-react'
import { Button } from '@/components/ui/button'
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
import { USERS } from '@/fixtures'
import { formatDate, formatPoints, formatRelative } from '@/lib/format'

export function UsersPage() {
  const [query, setQuery] = useState('')

  const filtered = useMemo(() => {
    if (!query) return USERS
    const q = query.toLowerCase()
    return USERS.filter(
      (u) =>
        u.name.toLowerCase().includes(q) ||
        u.email.toLowerCase().includes(q) ||
        u.externalId.toLowerCase().includes(q)
    )
  }, [query])

  return (
    <PageContainer>
      <PageHeader
        title="Users"
        description="View and manage your program members"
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
          placeholder="Search by name, email, or external ID"
          className="w-80"
        />
        <div className="ml-auto text-xs text-muted-foreground">
          Total: <span className="font-medium text-foreground tabular-nums">{filtered.length}</span>
        </div>
      </FilterBar>

      {filtered.length === 0 ? (
        <EmptyState
          icon={Users}
          title="No users match your search"
          description="Try a different name, email, or external ID."
        />
      ) : (
        <div className="rounded-lg border border-border bg-card overflow-hidden">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Name</TableHead>
                <TableHead>Email</TableHead>
                <TableHead>External ID</TableHead>
                <TableHead>Tier</TableHead>
                <TableHead className="text-right">Balance</TableHead>
                <TableHead className="text-right">Lifetime</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Last Activity</TableHead>
                <TableHead>Created</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.map((user) => (
                <TableRow key={user.id} className="hover:bg-muted/50 cursor-pointer">
                  <TableCell className="font-medium">{user.name}</TableCell>
                  <TableCell className="text-muted-foreground">{user.email}</TableCell>
                  <TableCell>
                    <TruncatedId id={user.externalId} />
                  </TableCell>
                  <TableCell className="text-muted-foreground">{user.tier ?? '—'}</TableCell>
                  <TableCell className="text-right tabular-nums font-medium">
                    {formatPoints(user.balance)}
                  </TableCell>
                  <TableCell className="text-right tabular-nums text-muted-foreground">
                    {formatPoints(user.lifetimeEarned)}
                  </TableCell>
                  <TableCell>
                    <StatusBadge status={user.status === 'active' ? 'Active' : 'Inactive'} />
                  </TableCell>
                  <TableCell className="text-muted-foreground text-xs">
                    {formatRelative(user.lastActivity)}
                  </TableCell>
                  <TableCell className="text-muted-foreground text-xs">
                    {formatDate(user.createdAt)}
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
