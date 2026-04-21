import { useNavigate, Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import { toast } from 'sonner'
import { Button } from '@/components/ui/button'
import { PageContainer, PageHeader } from '@/components/prototype/PagePlaceholder'
import { RewardForm, type RewardFormValues } from './RewardForm'
import { useEntities } from '@/stores/entity-store'
import type { RewardRecord } from '@/fixtures'

function genId() {
  return `rwd-${Math.random().toString(36).slice(2, 10)}`
}

export function NewRewardPage() {
  const navigate = useNavigate()
  const addReward = useEntities((s) => s.addReward)

  function handleSubmit(values: RewardFormValues) {
    const now = new Date().toISOString()
    const category =
      values.category === 'Other' ? values.customCategory.trim() : values.category || undefined

    const reward: RewardRecord = {
      id: genId(),
      name: values.name.trim(),
      type: values.fulfillment,
      pointsCost: values.pricingType === 'fixed' ? values.pointsCost : values.pointsCost,
      stock: values.unlimitedStock ? null : values.stock,
      status: 'Draft',
      createdAt: now,
      updatedAt: now,
      description: values.description.trim() || undefined,
      imageUrl: values.imageUrl.trim() || undefined,
      category,
      rewardType: values.rewardType,
      bundleItemIds: values.rewardType === 'bundle' ? values.bundleItemIds : undefined,
      source: values.source,
      partnerId: values.source === 'partner' ? values.partnerId : undefined,
      pricingType: values.pricingType,
      tierPricing: values.pricingType === 'dynamic' ? values.tierPricing : undefined,
      redemptionLimit: values.hasRedemptionLimit
        ? { count: values.redemptionLimitCount, period: values.redemptionLimitPeriod }
        : undefined,
      availableTierIds: values.availableTierIds.length > 0 ? values.availableTierIds : undefined,
      sku: values.sku.trim() || undefined,
      startDate: values.startDate || undefined,
      endDate: values.endDate || undefined,
      termsAndConditions: values.termsAndConditions.trim() || undefined,
    }

    addReward(reward)
    toast.success(`Reward '${reward.name}' created as Draft`, {
      action: { label: 'View', onClick: () => navigate(`/rewards/${reward.id}`) },
    })
    navigate('/rewards')
  }

  return (
    <PageContainer>
      <div className="mb-4">
        <Button variant="ghost" size="sm" asChild>
          <Link to="/rewards">
            <ArrowLeft />
            Back to rewards
          </Link>
        </Button>
      </div>
      <PageHeader
        title="New reward"
        description="Add a reward to your loyalty catalog for members to redeem."
      />
      <RewardForm
        submitLabel="Create reward"
        onSubmit={handleSubmit}
        onCancel={() => navigate('/rewards')}
      />
    </PageContainer>
  )
}
