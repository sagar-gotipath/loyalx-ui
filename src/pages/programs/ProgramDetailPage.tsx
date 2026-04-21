import { useMemo, useState } from 'react'
import { useParams, useNavigate, Link, Navigate } from 'react-router-dom'
import {
  ArrowLeft,
  Pencil,
  Play,
  Pause,
  XCircle,
  Copy as CopyIcon,
  Trash2,
  MoreHorizontal,
  AlertTriangle,
  Plus,
} from 'lucide-react'
import { toast } from 'sonner'
import { Button } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { PageContainer } from '@/components/prototype/PagePlaceholder'
import { StatusBadge } from '@/components/prototype/StatusBadge'
import { TruncatedId } from '@/components/prototype/TruncatedId'
import { EmptyState } from '@/components/prototype/EmptyState'
import { useEntities } from '@/stores/entity-store'
import { formatDate, formatDateTime } from '@/lib/format'

export function ProgramDetailPage() {
  const { id = '' } = useParams()
  const navigate = useNavigate()
  const program = useEntities((s) => s.programs.find((p) => p.id === id))
  const allRules = useEntities((s) => s.rules)
  const rules = useMemo(() => allRules.filter((r) => r.programId === id), [allRules, id])
  const updateProgram = useEntities((s) => s.updateProgram)
  const duplicateProgram = useEntities((s) => s.duplicateProgram)
  const deleteProgram = useEntities((s) => s.deleteProgram)
  const addProgram = useEntities((s) => s.addProgram)

  const [deleteOpen, setDeleteOpen] = useState(false)
  const [deactivateOpen, setDeactivateOpen] = useState(false)

  if (!program) {
    return <Navigate to="/programs" replace />
  }

  const isExpired =
    program.endDate && new Date(program.endDate) < new Date(new Date().toDateString())

  function handleActivate() {
    updateProgram(program!.id, { status: 'Active', updatedAt: new Date().toISOString() })
    toast.success(`'${program!.name}' is now active`)
  }

  function handlePause() {
    updateProgram(program!.id, { status: 'Paused', updatedAt: new Date().toISOString() })
    toast('Program paused', { description: 'Members will stop earning from this program.' })
  }

  function handleDeactivate() {
    updateProgram(program!.id, { status: 'Archived', updatedAt: new Date().toISOString() })
    setDeactivateOpen(false)
    toast('Program deactivated', { description: 'You can reactivate it any time.' })
  }

  function handleDuplicate() {
    const copy = duplicateProgram(program!.id)
    if (copy) {
      toast.success(`'${copy.name}' created as draft`, {
        action: { label: 'View', onClick: () => navigate(`/programs/${copy.id}`) },
      })
    }
  }

  function handleDelete() {
    const snapshot = program!
    deleteProgram(snapshot.id)
    setDeleteOpen(false)
    toast(`Program '${snapshot.name}' deleted`, {
      description: 'Associated earning rules were also removed.',
      action: {
        label: 'Undo',
        onClick: () => {
          addProgram(snapshot)
          toast.success(`Restored '${snapshot.name}'`)
        },
      },
    })
    navigate('/programs')
  }

  return (
    <PageContainer>
      <div className="mb-4">
        <Button variant="ghost" size="sm" asChild>
          <Link to="/programs">
            <ArrowLeft />
            Back to programs
          </Link>
        </Button>
      </div>

      {/* Header */}
      <div className="flex items-start justify-between gap-4 mb-6">
        <div className="min-w-0">
          <div className="flex items-center gap-3 flex-wrap">
            <h1 className="text-2xl font-semibold tracking-tight">{program.name}</h1>
            <StatusBadge status={program.status} />
          </div>
          {program.description && (
            <p className="text-sm text-muted-foreground mt-1 max-w-2xl">{program.description}</p>
          )}
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <Button variant="outline" size="sm" asChild>
            <Link to={`/programs/${program.id}/edit`}>
              <Pencil />
              Edit
            </Link>
          </Button>

          {program.status === 'Draft' || program.status === 'Paused' || program.status === 'Archived' ? (
            <Button size="sm" onClick={handleActivate}>
              <Play />
              Activate
            </Button>
          ) : (
            <Button variant="outline" size="sm" onClick={handlePause}>
              <Pause />
              Pause
            </Button>
          )}

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon-sm">
                <MoreHorizontal />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem onClick={handleDuplicate}>
                <CopyIcon />
                Duplicate
              </DropdownMenuItem>
              {program.status === 'Active' && (
                <DropdownMenuItem onClick={() => setDeactivateOpen(true)}>
                  <XCircle />
                  Deactivate
                </DropdownMenuItem>
              )}
              <DropdownMenuSeparator />
              <DropdownMenuItem
                className="text-destructive focus:text-destructive"
                onClick={() => setDeleteOpen(true)}
              >
                <Trash2 />
                Delete
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>

      {/* Expired warning */}
      {isExpired && program.status === 'Active' && (
        <div className="mb-6 rounded-lg border border-warning/30 bg-[var(--color-warning-subtle)] p-3 flex items-start gap-3">
          <AlertTriangle className="size-4 text-[var(--color-warning-700)] shrink-0 mt-0.5" />
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-[var(--color-warning-700)]">
              This program's end date has passed
            </p>
            <p className="text-xs text-[var(--color-warning-700)]/80 mt-0.5">
              Program ended on {formatDate(program.endDate!)}. Members will continue earning until
              you pause or deactivate it.
            </p>
          </div>
          <Button size="xs" variant="outline" onClick={handlePause}>
            Pause now
          </Button>
        </div>
      )}

      {/* Tabs */}
      <Tabs defaultValue="details">
        <TabsList>
          <TabsTrigger value="details">Details</TabsTrigger>
          <TabsTrigger value="rules">Earning Rules ({rules.length})</TabsTrigger>
          <TabsTrigger value="members">Members</TabsTrigger>
        </TabsList>

        <TabsContent value="details" className="mt-4 space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Program details</CardTitle>
            </CardHeader>
            <CardContent className="space-y-0 divide-y divide-border">
              <MetaRow label="Type" value={program.type} />
              <MetaRow
                label="Points currency"
                value={
                  program.pointsLabel
                    ? `${program.pointsLabel}${program.currencySymbol ? ` · ${program.currencySymbol}` : ''}`
                    : 'Points'
                }
              />
              <MetaRow
                label="Schedule"
                value={
                  program.startDate || program.endDate
                    ? `${program.startDate ? formatDate(program.startDate) : 'Immediate'} → ${program.endDate ? formatDate(program.endDate) : 'No end'}`
                    : 'Ongoing'
                }
              />
              <MetaRow label="Created" value={formatDateTime(program.createdAt)} />
              {program.updatedAt && (
                <MetaRow label="Last updated" value={formatDateTime(program.updatedAt)} />
              )}
              {program.createdBy && (
                <MetaRow
                  label="Created by"
                  value={
                    <div>
                      <p className="text-sm">{program.createdBy.name}</p>
                      <p className="text-xs text-muted-foreground">{program.createdBy.email}</p>
                    </div>
                  }
                />
              )}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-base">Technical details</CardTitle>
              <CardDescription>For API integration and support.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-0 divide-y divide-border">
              <MetaRow
                label="Program ID"
                value={<TruncatedId id={program.id} length={24} />}
              />
              {program.slug && <MetaRow label="Slug" value={<code className="text-xs font-mono">{program.slug}</code>} />}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="rules" className="mt-4">
          {rules.length === 0 ? (
            <EmptyState
              title="No earning rules configured"
              description="Add a rule to define how members earn points in this program."
              action={
                <Button size="sm" asChild>
                  <Link to={`/programs/${program.id}/rules/new`}>
                    <Plus />
                    Add rule
                  </Link>
                </Button>
              }
            />
          ) : (
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0">
                <div>
                  <CardTitle className="text-base">Earning rules</CardTitle>
                  <CardDescription>
                    How members earn points in this program.
                  </CardDescription>
                </div>
                <Button size="sm" asChild>
                  <Link to={`/programs/${program.id}/rules/new`}>
                    <Plus />
                    Add rule
                  </Link>
                </Button>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {rules.map((rule) => (
                    <div
                      key={rule.id}
                      className="flex items-center gap-3 rounded-lg border border-border p-3 hover:bg-muted/50 cursor-pointer"
                      onClick={() => navigate(`/programs/${program.id}/rules/${rule.id}`)}
                    >
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium">{rule.name}</p>
                        <p className="text-xs text-muted-foreground mt-0.5">
                          {rule.type.replace(/_/g, ' ')} · priority {rule.priority}
                        </p>
                      </div>
                      <StatusBadge status={rule.status} />
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}
        </TabsContent>

        <TabsContent value="members" className="mt-4">
          <EmptyState
            title="Members view coming soon"
            description="See who's enrolled in this program and their current balances."
          />
        </TabsContent>
      </Tabs>

      {/* Deactivate confirmation */}
      <Dialog open={deactivateOpen} onOpenChange={setDeactivateOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Deactivate this program?</DialogTitle>
            <DialogDescription>
              Members will stop earning points immediately. Existing balances remain intact. You
              can reactivate the program any time.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={() => setDeactivateOpen(false)}>
              Cancel
            </Button>
            <Button variant="destructive" onClick={handleDeactivate}>
              Deactivate
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Delete confirmation */}
      <Dialog open={deleteOpen} onOpenChange={setDeleteOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Delete this program?</DialogTitle>
            <DialogDescription>
              This will permanently remove the program and all its earning rules. Member balances
              and ledger entries are preserved. This cannot be undone.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={() => setDeleteOpen(false)}>
              Cancel
            </Button>
            <Button variant="destructive" onClick={handleDelete}>
              Delete program
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </PageContainer>
  )
}

function MetaRow({ label, value }: { label: string; value: React.ReactNode }) {
  return (
    <div className="grid grid-cols-[160px_1fr] gap-4 py-3 first:pt-0 last:pb-0">
      <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide">
        {label}
      </p>
      <div className="text-sm">{value}</div>
    </div>
  )
}

