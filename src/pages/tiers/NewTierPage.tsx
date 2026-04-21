import { useNavigate, Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import { toast } from 'sonner'
import { Button } from '@/components/ui/button'
import { PageContainer, PageHeader } from '@/components/prototype/PagePlaceholder'
import { TierForm, type TierFormValues } from './TierForm'
import { useEntities } from '@/stores/entity-store'
import type { TierRecord } from '@/fixtures'

function genId() {
  return `tier-${Math.random().toString(36).slice(2, 10)}`
}

export function NewTierPage() {
  const navigate = useNavigate()
  const addTier = useEntities((s) => s.addTier)

  function handleSubmit(values: TierFormValues) {
    const now = new Date().toISOString()
    const tier: TierRecord = {
      id: genId(),
      name: values.name.trim(),
      description: values.description.trim(),
      priority: values.priority,
      minPoints: values.minPoints,
      maxPoints: values.maxPoints,
      minLifetimeEarned: values.minLifetimeEarned,
      status: 'Draft',
      createdAt: now,
      updatedAt: now,
      color: values.color,
      multiplier: values.multiplier,
      qualificationMethod: values.qualificationMethod,
      exclusiveRewardIds: values.exclusiveRewardIds,
      customBenefits: values.customBenefits,
      gracePeriodDays: values.gracePeriodDays || undefined,
    }
    addTier(tier)
    toast.success(`Tier '${tier.name}' created as Draft`, {
      action: { label: 'View', onClick: () => navigate(`/tiers/${tier.id}`) },
    })
    navigate('/tiers')
  }

  return (
    <PageContainer>
      <div className="mb-4">
        <Button variant="ghost" size="sm" asChild>
          <Link to="/tiers">
            <ArrowLeft />
            Back to tiers
          </Link>
        </Button>
      </div>
      <PageHeader
        title="New tier"
        description="Define how members qualify and what they earn at this tier."
      />
      <TierForm
        submitLabel="Create tier"
        onSubmit={handleSubmit}
        onCancel={() => navigate('/tiers')}
      />
    </PageContainer>
  )
}
