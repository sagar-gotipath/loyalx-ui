import { useNavigate, useParams, Link, Navigate } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import { toast } from 'sonner'
import { Button } from '@/components/ui/button'
import { PageContainer, PageHeader } from '@/components/prototype/PagePlaceholder'
import { RuleForm, type RuleFormValues } from './RuleForm'
import { useEntities } from '@/stores/entity-store'

export function EditRulePage() {
  const { programId = '', id = '' } = useParams()
  const navigate = useNavigate()
  const program = useEntities((s) => s.programs.find((p) => p.id === programId))
  const rule = useEntities((s) => s.rules.find((r) => r.id === id))
  const updateRule = useEntities((s) => s.updateRule)

  if (!program || !rule) {
    return <Navigate to="/programs" replace />
  }

  function toInputDateTime(iso?: string): string {
    if (!iso) return ''
    return iso.slice(0, 16) // "2026-04-15T01:59"
  }

  function handleSubmit(values: RuleFormValues) {
    updateRule(rule!.id, {
      name: values.name.trim(),
      priority: values.priority,
      config: {
        pointsPerUnit: values.pointsPerUnit,
        unit: values.unit,
        multiplier: values.multiplier,
        minAmount: values.minAmount,
        maxPointsPerTx: values.maxPointsPerTx,
        dailyCap: values.dailyCap || undefined,
        bonusPoints: values.bonusPoints,
        pointsPerLogin: values.pointsPerLogin,
        streakBonus: values.streakBonus || undefined,
        referrerPoints: values.referrerPoints,
        referredPoints: values.referredPoints,
        eventName: values.eventName || undefined,
      },
      startsAt: values.startsAt || undefined,
      endsAt: values.endsAt || undefined,
      updatedAt: new Date().toISOString(),
    })
    toast.success('Rule updated')
    navigate(`/programs/${program!.id}/rules/${rule!.id}`)
  }

  return (
    <PageContainer>
      <div className="mb-4">
        <Button variant="ghost" size="sm" asChild>
          <Link to={`/programs/${program.id}/rules/${rule.id}`}>
            <ArrowLeft />
            Back to rule
          </Link>
        </Button>
      </div>
      <PageHeader
        title="Edit rule"
        description={`Update '${rule.name}'. Changes take effect immediately.`}
      />
      <RuleForm
        isEdit
        submitLabel="Save changes"
        pointsLabel={program.pointsLabel ?? 'Points'}
        currencySymbol={program.currencySymbol ?? '৳'}
        defaultValues={{
          name: rule.name,
          type: rule.type,
          pointsPerUnit: rule.config.pointsPerUnit ?? 1,
          unit: rule.config.unit ?? 'currency',
          multiplier: rule.config.multiplier ?? 1,
          minAmount: rule.config.minAmount ?? 0,
          maxPointsPerTx: rule.config.maxPointsPerTx ?? 0,
          dailyCap: rule.config.dailyCap ?? 0,
          bonusPoints: rule.config.bonusPoints ?? 0,
          pointsPerLogin: rule.config.pointsPerLogin ?? 0,
          streakBonus: rule.config.streakBonus ?? 0,
          referrerPoints: rule.config.referrerPoints ?? 0,
          referredPoints: rule.config.referredPoints ?? 0,
          eventName: rule.config.eventName ?? '',
          priority: rule.priority,
          startsAt: toInputDateTime(rule.startsAt),
          endsAt: toInputDateTime(rule.endsAt),
        }}
        onSubmit={handleSubmit}
        onCancel={() => navigate(`/programs/${program.id}/rules/${rule.id}`)}
      />
    </PageContainer>
  )
}
