import { useNavigate, Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import { toast } from 'sonner'
import { Button } from '@/components/ui/button'
import { PageContainer, PageHeader } from '@/components/prototype/PagePlaceholder'
import { OfferForm, type OfferFormValues } from './OfferForm'
import { useEntities } from '@/stores/entity-store'
import type { PartnerOffer, OfferStatus } from '@/fixtures'

function genId() {
  return `offer-${Math.random().toString(36).slice(2, 10)}`
}

export function NewOfferPage() {
  const navigate = useNavigate()
  const addOffer = useEntities((s) => s.addOffer)

  function buildOffer(values: OfferFormValues, status: OfferStatus): PartnerOffer {
    const now = new Date().toISOString()
    const category = values.category === 'Other' ? values.customCategory.trim() : values.category
    return {
      id: genId(),
      name: values.name.trim(),
      description: values.description.trim(),
      category,
      basePointsCost: values.basePointsCost,
      commissionPercent: values.commissionPercent,
      fulfillment: values.fulfillment,
      status,
      imageUrl: values.imageUrl.trim() || undefined,
      termsAndConditions: values.termsAndConditions.trim() || undefined,
      createdAt: now,
      updatedAt: now,
    }
  }

  function handleSubmit(values: OfferFormValues) {
    const offer = buildOffer(values, 'Draft')
    addOffer(offer)
    toast.success(`Offer '${offer.name}' saved as Draft`, {
      action: { label: 'View', onClick: () => navigate(`/offers/${offer.id}`) },
    })
    navigate('/offers')
  }

  function handleSubmitForReview(values: OfferFormValues) {
    const offer = buildOffer(values, 'Under Review')
    addOffer(offer)
    toast.success(`Offer submitted for review`, {
      description: 'The LoyalX team typically reviews offers within 1-2 business days.',
      action: { label: 'View', onClick: () => navigate(`/offers/${offer.id}`) },
    })
    navigate('/offers')
  }

  return (
    <PageContainer>
      <div className="mb-4">
        <Button variant="ghost" size="sm" asChild>
          <Link to="/offers">
            <ArrowLeft />
            Back to offers
          </Link>
        </Button>
      </div>
      <PageHeader
        title="New offer"
        description="Create an offer to list in the LoyalX marketplace."
      />
      <OfferForm
        submitLabel="Save as Draft"
        secondaryAction={{
          label: 'Submit for Review',
          onClick: handleSubmitForReview,
        }}
        onSubmit={handleSubmit}
        onCancel={() => navigate('/offers')}
      />
    </PageContainer>
  )
}
