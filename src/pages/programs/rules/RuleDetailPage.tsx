import { useState } from 'react'
import { useNavigate, useParams, Link, Navigate } from 'react-router-dom'
import {
  ArrowLeft,
  Pencil,
  Play,
  Pause,
  Trash2,
  MoreHorizontal,
  AlertTriangle,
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
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { PageContainer } from '@/components/prototype/PagePlaceholder'
import { StatusBadge } from '@/components/prototype/StatusBadge'
import { TruncatedId } from '@/components/prototype/TruncatedId'
import { CalloutWarning } from '@/components/prototype/forms/LivePreview'
import { RulePreview, type PreviewValues } from './RulePreview'
import { getRuleTypeDef } from './ruleTypes'
import { useEntities } from '@/stores/entity-store'
import { formatDateTime, formatPoints } from '@/lib/format'

export function RuleDetailPage() {
  const { programId = '', id = '' } = useParams()
  const navigate = useNavigate()
  const program = useEntities((s) => s.programs.find((p) => p.id === programId))
  const rule = useEntities((s) => s.rules.find((r) => r.id === id))
  const updateRule = useEntities((s) => s.updateRule)
  const deleteRule = useEntities((s) => s.deleteRule)
  const addRule = useEntities((s) => s.addRule)

  const [deleteOpen, setDeleteOpen] = useState(false)

  if (!program || !rule) {
    return <Navigate to="/programs" replace />
  }

  const typeDef = getRuleTypeDef(rule.type)
  const Icon = typeDef.icon
  const pLabel = (program.pointsLabel ?? 'Points').toLowerCase()
  const currencySymbol = program.currencySymbol ?? '৳'

  const previewValues: PreviewValues = {
    type: rule.type,
    pointsPerUnit: rule.config.pointsPerUnit ?? 0,
    unit: rule.config.unit ?? 'currency',
    multiplier: rule.config.multiplier ?? 1,
    minAmount: rule.config.minAmount ?? 0,
    maxPointsPerTx: rule.config.maxPointsPerTx ?? 0,
    bonusPoints: rule.config.bonusPoints ?? 0,
    pointsPerLogin: rule.config.pointsPerLogin ?? 0,
    referrerPoints: rule.config.referrerPoints ?? 0,
    referredPoints: rule.config.referredPoints ?? 0,
    eventName: rule.config.eventName ?? '',
    pointsLabel: program.pointsLabel ?? 'Points',
    currencySymbol,
  }

  function handlePause() {
    updateRule(rule!.id, { status: 'Paused', updatedAt: new Date().toISOString() })
    toast('Rule paused', { description: 'Members will stop earning from this rule.' })
  }

  function handleActivate() {
    updateRule(rule!.id, { status: 'Active', updatedAt: new Date().toISOString() })
    toast.success('Rule active')
  }

  function handleDelete() {
    const snapshot = rule!
    deleteRule(snapshot.id)
    setDeleteOpen(false)
    toast(`Rule '${snapshot.name}' deleted`, {
      action: {
        label: 'Undo',
        onClick: () => {
          addRule(snapshot)
          toast.success(`Restored '${snapshot.name}'`)
        },
      },
    })
    navigate(`/programs/${program!.id}`)
  }

  const misconfigHighMultiplier = (rule.config.multiplier ?? 1) > 10

  return (
    <PageContainer>
      <div className="mb-4">
        <Button variant="ghost" size="sm" asChild>
          <Link to={`/programs/${program.id}`}>
            <ArrowLeft />
            Back to {program.name}
          </Link>
        </Button>
      </div>

      {/* Header */}
      <div className="flex items-start justify-between gap-4 mb-6">
        <div className="min-w-0 flex items-start gap-3">
          <div className="size-10 rounded-md bg-muted flex items-center justify-center shrink-0 mt-0.5">
            <Icon className="size-5" />
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-3 flex-wrap">
              <h1 className="text-2xl font-semibold tracking-tight">{rule.name}</h1>
              <StatusBadge status={rule.status} />
            </div>
            <p className="text-sm text-muted-foreground mt-1">
              {typeDef.label} · {typeDef.description}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <Button variant="outline" size="sm" asChild>
            <Link to={`/programs/${program.id}/rules/${rule.id}/edit`}>
              <Pencil />
              Edit
            </Link>
          </Button>
          {rule.status === 'Active' ? (
            <Button variant="outline" size="sm" onClick={handlePause}>
              <Pause />
              Pause
            </Button>
          ) : (
            <Button size="sm" onClick={handleActivate}>
              <Play />
              Activate
            </Button>
          )}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon-sm">
                <MoreHorizontal />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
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

      {/* Misconfiguration warning */}
      {misconfigHighMultiplier && (
        <div className="mb-6 rounded-lg border border-warning/30 bg-[var(--color-warning-subtle)] p-3 flex items-start gap-3">
          <AlertTriangle className="size-4 text-[var(--color-warning-700)] shrink-0 mt-0.5" />
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-[var(--color-warning-700)]">
              Unusually high multiplier ({rule.config.multiplier}×)
            </p>
            <p className="text-xs text-[var(--color-warning-700)]/80 mt-0.5">
              Did you mean {((rule.config.multiplier ?? 1) / 100).toFixed(2)}× or{' '}
              {rule.config.multiplier}.0×? Edit the rule to correct this if it was unintentional.
            </p>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-6">
        <div className="space-y-4 min-w-0">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Configuration</CardTitle>
              <CardDescription>How this rule awards points.</CardDescription>
            </CardHeader>
            <CardContent className="divide-y divide-border">
              {rule.type === 'purchase' && (
                <>
                  <MetaRow
                    label="Earn rate"
                    value={`${formatPoints(rule.config.pointsPerUnit ?? 0)} ${pLabel} per ${rule.config.unit === 'item' ? 'item' : currencySymbol}${rule.config.unit === 'currency' ? '' : ''}`}
                  />
                  {(rule.config.multiplier ?? 1) !== 1 && (
                    <MetaRow
                      label="Bonus multiplier"
                      value={`${rule.config.multiplier}×`}
                    />
                  )}
                  {(rule.config.minAmount ?? 0) > 0 && (
                    <MetaRow
                      label="Minimum qualifying amount"
                      value={`${currencySymbol}${formatPoints(rule.config.minAmount ?? 0)}`}
                    />
                  )}
                </>
              )}
              {(rule.type === 'signup_bonus' ||
                rule.type === 'birthday' ||
                rule.type === 'first_purchase') && (
                <MetaRow
                  label="Bonus"
                  value={`${formatPoints(rule.config.bonusPoints ?? 0)} ${pLabel}`}
                />
              )}
              {rule.type === 'daily_login' && (
                <>
                  <MetaRow
                    label="Points per login"
                    value={`${formatPoints(rule.config.pointsPerLogin ?? 0)} ${pLabel}`}
                  />
                  {(rule.config.streakBonus ?? 0) > 0 && (
                    <MetaRow
                      label="Streak bonus"
                      value={`${formatPoints(rule.config.streakBonus ?? 0)} ${pLabel}`}
                    />
                  )}
                </>
              )}
              {rule.type === 'referral' && (
                <>
                  <MetaRow
                    label="Points for referrer"
                    value={`${formatPoints(rule.config.referrerPoints ?? 0)} ${pLabel}`}
                  />
                  <MetaRow
                    label="Points for new member"
                    value={`${formatPoints(rule.config.referredPoints ?? 0)} ${pLabel}`}
                  />
                </>
              )}
              {rule.type === 'custom_event' && (
                <>
                  <MetaRow
                    label="Event identifier"
                    value={
                      <code className="font-mono text-xs bg-muted px-1.5 py-0.5 rounded">
                        {rule.config.eventName}
                      </code>
                    }
                  />
                  <MetaRow
                    label="Points per event"
                    value={`${formatPoints(rule.config.bonusPoints ?? 0)} ${pLabel}`}
                  />
                </>
              )}
              {(rule.config.maxPointsPerTx ?? 0) > 0 && (
                <MetaRow
                  label="Points cap per transaction"
                  value={`${formatPoints(rule.config.maxPointsPerTx ?? 0)} ${pLabel}`}
                />
              )}
              {(rule.config.dailyCap ?? 0) > 0 && (
                <MetaRow
                  label="Daily cap per member"
                  value={`${formatPoints(rule.config.dailyCap ?? 0)} ${pLabel}`}
                />
              )}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-base">Schedule & metadata</CardTitle>
            </CardHeader>
            <CardContent className="divide-y divide-border">
              <MetaRow label="Priority" value={rule.priority} />
              {rule.startsAt && (
                <MetaRow label="Active from" value={formatDateTime(rule.startsAt)} />
              )}
              {rule.endsAt && (
                <MetaRow label="Active until" value={formatDateTime(rule.endsAt)} />
              )}
              <MetaRow label="Created" value={formatDateTime(rule.createdAt)} />
              {rule.updatedAt && (
                <MetaRow label="Last updated" value={formatDateTime(rule.updatedAt)} />
              )}
              <MetaRow label="Rule ID" value={<TruncatedId id={rule.id} length={24} />} />
            </CardContent>
          </Card>

          {misconfigHighMultiplier && (
            <CalloutWarning>
              <strong>Tip:</strong> Multiplier is typically between 1.0 and 3.0. Higher values often
              mean every transaction will hit the points cap and members earn less than expected.
            </CalloutWarning>
          )}
        </div>

        {/* Right rail: live visualization */}
        <div>
          <RulePreview values={previewValues} />
        </div>
      </div>

      {/* Delete confirmation */}
      <Dialog open={deleteOpen} onOpenChange={setDeleteOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Delete this rule?</DialogTitle>
            <DialogDescription>
              Members will stop earning from this rule immediately. Past earnings remain in the
              ledger. This cannot be undone.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={() => setDeleteOpen(false)}>
              Cancel
            </Button>
            <Button variant="destructive" onClick={handleDelete}>
              Delete rule
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </PageContainer>
  )
}

function MetaRow({ label, value }: { label: string; value: React.ReactNode }) {
  return (
    <div className="grid grid-cols-[180px_1fr] gap-4 py-2.5 first:pt-0 last:pb-0">
      <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide">{label}</p>
      <div className="text-sm">{value}</div>
    </div>
  )
}
