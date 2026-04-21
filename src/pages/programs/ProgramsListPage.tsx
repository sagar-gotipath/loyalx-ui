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
import { PageContainer, PageHeader } from '@/components/prototype/PagePlaceholder'
import { StatusBadge } from '@/components/prototype/StatusBadge'
import { EmptyState } from '@/components/prototype/EmptyState'
import { FilterBar, SearchInput } from '@/components/prototype/Filters'
import { useEntities } from '@/stores/entity-store'
import { formatDate } from '@/lib/format'

export function ProgramsListPage() {
  const [query, setQuery] = useState('')
  const navigate = useNavigate()
  const programs = useEntities((s) => s.programs)

  const filtered = useMemo(() => {
    if (!query) return programs
    const q = query.toLowerCase()
    return programs.filter((p) => p.name.toLowerCase().includes(q))
  }, [query, programs])

  return (
    <PageContainer>
      <PageHeader
        title="Programs"
        description="Configure and manage loyalty programs"
        actions={
          <Button size="sm" asChild>
            <Link to="/programs/new">
              <Plus />
              New Program
            </Link>
          </Button>
        }
      />

      <FilterBar>
        <SearchInput
          value={query}
          onChange={setQuery}
          placeholder="Search programs"
          className="w-72"
        />
      </FilterBar>

      {filtered.length === 0 ? (
        <EmptyState
          icon={Gift}
          title="No programs yet"
          description="Create your first loyalty program to start rewarding your customers."
          action={
            <Button size="sm" asChild>
              <Link to="/programs/new">
                <Plus />
                Create Program
              </Link>
            </Button>
          }
        />
      ) : (
        <div className="rounded-lg border border-border bg-card overflow-hidden">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Program</TableHead>
                <TableHead>Type</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Created</TableHead>
                <TableHead className="w-8"></TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.map((p) => (
                <TableRow
                  key={p.id}
                  className="hover:bg-muted/50 cursor-pointer"
                  onClick={() => navigate(`/programs/${p.id}`)}
                >
                  <TableCell className="font-medium">{p.name}</TableCell>
                  <TableCell className="text-muted-foreground">{p.type}</TableCell>
                  <TableCell>
                    <StatusBadge status={p.status} />
                  </TableCell>
                  <TableCell className="text-muted-foreground text-xs">
                    {formatDate(p.createdAt)}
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
