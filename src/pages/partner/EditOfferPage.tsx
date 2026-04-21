import { useNavigate, useParams, Link, Navigate } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import { toast } from 'sonner'
import { Button } from '@/components/ui/button'
import { PageContainer, PageHeader } from '@/components/prototype/PagePlaceholder'
import { OfferForm, type OfferFormValues } from './OfferForm'
import { useEntities } from '@/stores/entity-store'
import { REWARD_CATEGORIES } from '@/fixtures'

export function EditOfferPage() {
  const { id = '' } = useParams()
  const navigate = useNavigate()
  const offer = useEntities((s) => s.offers.find((o) => o.id === id))
  const updateOffer = useEntities((s) => s.updateOffer)

  if (!offer) return <Navigate to="/offers" replace />

  const storedCategoryIsPredefined = REWARD_CATEGORIES.includes(
    offer.category as (typeof REWARD_CATEGORIES)[number]
  )

  function handleSubmit(values: OfferFormValues) {
    const category = values.category === 'Other' ? values.customCategory.trim() : values.category
    updateOffer(offer!.id, {
      name: values.name.trim(),
      description: values.description.trim(),
      imageUrl: values.imageUrl.trim() || undefined,
      category,
      basePointsCost: values.basePointsCost,
      commissionPercent: values.commissionPercent,
      fulfillment: values.fulfillment,
      termsAndConditions: values.termsAndConditions.trim() || undefined,
      updatedAt: new Date().toISOString(),
    })
    toast.success('Offer updated')
    navigate(`/offers/${offer!.id}`)
  }

  return (
    <PageContainer>
      <div className="mb-4">
        <Button variant="ghost" size="sm" asChild>
          <Link to={`/offers/${offer.id}`}>
            <ArrowLeft />
            Back to offer
          </Link>
        </Button>
      </div>
      <PageHeader
        title="Edit offer"
        description={`Update '${offer.name}'. ${offer.status === 'Approved' ? 'Changes require re-review.' : ''}`}
      />
      <OfferForm
        isEdit
        submitLabel="Save changes"
        defaultValues={{
          name: offer.name,
          description: offer.description,
          imageUrl: offer.imageUrl ?? '',
          category: storedCategoryIsPredefined ? offer.category : 'Other',
          customCategory: storedCategoryIsPredefined ? '' : offer.category,
          basePointsCost: offer.basePointsCost,
          commissionPercent: offer.commissionPercent,
          fulfillment: offer.fulfillment,
          termsAndConditions: offer.termsAndConditions ?? '',
        }}
        onSubmit={handleSubmit}
        onCancel={() => navigate(`/offers/${offer.id}`)}
      />
    </PageContainer>
  )
}
