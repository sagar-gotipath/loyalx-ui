import { useNavigate, useParams, Link, Navigate } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import { toast } from 'sonner'
import { Button } from '@/components/ui/button'
import { PageContainer, PageHeader } from '@/components/prototype/PagePlaceholder'
import { RewardForm, type RewardFormValues } from './RewardForm'
import { useEntities } from '@/stores/entity-store'
import { REWARD_CATEGORIES } from '@/fixtures'

export function EditRewardPage() {
  const { id = '' } = useParams()
  const navigate = useNavigate()
  const reward = useEntities((s) => s.rewards.find((r) => r.id === id))
  const updateReward = useEntities((s) => s.updateReward)

  if (!reward) return <Navigate to="/rewards" replace />

  const storedCategoryIsPredefined =
    reward.category && REWARD_CATEGORIES.includes(reward.category as (typeof REWARD_CATEGORIES)[number])

  function handleSubmit(values: RewardFormValues) {
    const category =
      values.category === 'Other' ? values.customCategory.trim() : values.category || undefined

    updateReward(reward!.id, {
      name: values.name.trim(),
      type: values.fulfillment,
      pointsCost: values.pointsCost,
      stock: values.unlimitedStock ? null : values.stock,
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
      updatedAt: new Date().toISOString(),
    })
    toast.success('Reward updated')
    navigate(`/rewards/${reward!.id}`)
  }

  return (
    <PageContainer>
      <div className="mb-4">
        <Button variant="ghost" size="sm" asChild>
          <Link to={`/rewards/${reward.id}`}>
            <ArrowLeft />
            Back to reward
          </Link>
        </Button>
      </div>
      <PageHeader
        title="Edit reward"
        description={`Update '${reward.name}'. Changes take effect immediately.`}
      />
      <RewardForm
        editingId={reward.id}
        submitLabel="Save changes"
        defaultValues={{
          name: reward.name,
          description: reward.description ?? '',
          imageUrl: reward.imageUrl ?? '',
          category: storedCategoryIsPredefined ? (reward.category ?? '') : reward.category ? 'Other' : '',
          customCategory: storedCategoryIsPredefined ? '' : (reward.category ?? ''),
          termsAndConditions: reward.termsAndConditions ?? '',
          rewardType: reward.rewardType ?? 'single',
          bundleItemIds: reward.bundleItemIds ?? [],
          source: reward.source ?? 'self',
          partnerId: reward.partnerId ?? '',
          fulfillment: reward.type,
          pricingType: reward.pricingType ?? 'fixed',
          pointsCost: reward.pointsCost,
          tierPricing: reward.tierPricing ?? {},
          unlimitedStock: reward.stock === null,
          stock: reward.stock ?? 0,
          hasRedemptionLimit: !!reward.redemptionLimit,
          redemptionLimitCount: reward.redemptionLimit?.count ?? 1,
          redemptionLimitPeriod: reward.redemptionLimit?.period ?? 'day',
          availableTierIds: reward.availableTierIds ?? [],
          sku: reward.sku ?? '',
          startDate: reward.startDate?.slice(0, 10) ?? '',
          endDate: reward.endDate?.slice(0, 10) ?? '',
        }}
        onSubmit={handleSubmit}
        onCancel={() => navigate(`/rewards/${reward.id}`)}
      />
    </PageContainer>
  )
}
