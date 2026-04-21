import { useNavigate, useParams, Link, Navigate } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import { toast } from 'sonner'
import { Button } from '@/components/ui/button'
import { PageContainer, PageHeader } from '@/components/prototype/PagePlaceholder'
import { TierForm, type TierFormValues } from './TierForm'
import { useEntities } from '@/stores/entity-store'

export function EditTierPage() {
  const { id = '' } = useParams()
  const navigate = useNavigate()
  const tier = useEntities((s) => s.tiers.find((t) => t.id === id))
  const updateTier = useEntities((s) => s.updateTier)

  if (!tier) return <Navigate to="/tiers" replace />

  function handleSubmit(values: TierFormValues) {
    updateTier(tier!.id, {
      name: values.name.trim(),
      description: values.description.trim(),
      priority: values.priority,
      minPoints: values.minPoints,
      maxPoints: values.maxPoints,
      minLifetimeEarned: values.minLifetimeEarned,
      color: values.color,
      multiplier: values.multiplier,
      qualificationMethod: values.qualificationMethod,
      exclusiveRewardIds: values.exclusiveRewardIds,
      customBenefits: values.customBenefits,
      gracePeriodDays: values.gracePeriodDays || undefined,
      updatedAt: new Date().toISOString(),
    })
    toast.success('Tier updated')
    navigate(`/tiers/${tier!.id}`)
  }

  return (
    <PageContainer>
      <div className="mb-4">
        <Button variant="ghost" size="sm" asChild>
          <Link to={`/tiers/${tier.id}`}>
            <ArrowLeft />
            Back to tier
          </Link>
        </Button>
      </div>
      <PageHeader
        title="Edit tier"
        description={`Update '${tier.name}'. Changes take effect immediately.`}
      />
      <TierForm
        editingId={tier.id}
        submitLabel="Save changes"
        defaultValues={{
          name: tier.name,
          description: tier.description ?? '',
          priority: tier.priority,
          color: tier.color ?? '#C0C0C0',
          qualificationMethod: tier.qualificationMethod ?? 'both',
          minPoints: tier.minPoints,
          maxPoints: tier.maxPoints,
          minLifetimeEarned: tier.minLifetimeEarned,
          multiplier: tier.multiplier ?? 1,
          exclusiveRewardIds: tier.exclusiveRewardIds ?? [],
          customBenefits: tier.customBenefits ?? [],
          gracePeriodDays: tier.gracePeriodDays ?? 0,
        }}
        onSubmit={handleSubmit}
        onCancel={() => navigate(`/tiers/${tier.id}`)}
      />
    </PageContainer>
  )
}
