import { useNavigate, useParams, Link, Navigate } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import { toast } from 'sonner'
import { Button } from '@/components/ui/button'
import { PageContainer, PageHeader } from '@/components/prototype/PagePlaceholder'
import { RuleForm, type RuleFormValues } from './RuleForm'
import { useEntities, type EarningRule } from '@/stores/entity-store'

function genId() {
  return `rule-${Math.random().toString(36).slice(2, 10)}`
}

function buildRule(programId: string, values: RuleFormValues): EarningRule {
  const now = new Date().toISOString()
  return {
    id: genId(),
    programId,
    name: values.name.trim(),
    type: values.type,
    status: 'Active',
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
    createdAt: now,
    updatedAt: now,
  }
}

export function NewRulePage() {
  const { programId = '' } = useParams()
  const navigate = useNavigate()
  const program = useEntities((s) => s.programs.find((p) => p.id === programId))
  const addRule = useEntities((s) => s.addRule)

  if (!program) {
    return <Navigate to="/programs" replace />
  }

  function handleSubmit(values: RuleFormValues) {
    const rule = buildRule(program!.id, values)
    addRule(rule)
    toast.success(`Rule '${rule.name}' added to ${program!.name}`)
    navigate(`/programs/${program!.id}`)
  }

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
      <PageHeader
        title="New earning rule"
        description={`Configure how members earn points in '${program.name}'.`}
      />
      <RuleForm
        submitLabel="Create rule"
        pointsLabel={program.pointsLabel ?? 'Points'}
        currencySymbol={program.currencySymbol ?? '৳'}
        onSubmit={handleSubmit}
        onCancel={() => navigate(`/programs/${program.id}`)}
      />
    </PageContainer>
  )
}
