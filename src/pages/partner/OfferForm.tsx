import { useState } from 'react'
import { Gift } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { FormSection, FormField, FormActions } from '@/components/prototype/forms/FormSection'
import { RadioCards } from '@/components/prototype/forms/RadioCards'
import { CalloutInfo } from '@/components/prototype/forms/LivePreview'
import { REWARD_CATEGORIES, type OfferFulfillment } from '@/fixtures'

export interface OfferFormValues {
  name: string
  description: string
  imageUrl: string
  category: string
  customCategory: string
  basePointsCost: number
  commissionPercent: number
  fulfillment: OfferFulfillment
  termsAndConditions: string
}

export const DEFAULT_OFFER_VALUES: OfferFormValues = {
  name: '',
  description: '',
  imageUrl: '',
  category: '',
  customCategory: '',
  basePointsCost: 100,
  commissionPercent: 10,
  fulfillment: 'Voucher',
  termsAndConditions: '',
}

interface OfferFormProps {
  defaultValues?: Partial<OfferFormValues>
  submitLabel: string
  secondaryAction?: { label: string; onClick: (values: OfferFormValues) => void }
  onSubmit: (values: OfferFormValues) => void
  onCancel: () => void
  isEdit?: boolean
}

export function OfferForm({
  defaultValues,
  submitLabel,
  secondaryAction,
  onSubmit,
  onCancel,
  isEdit = false,
}: OfferFormProps) {
  const [v, setV] = useState<OfferFormValues>({ ...DEFAULT_OFFER_VALUES, ...defaultValues })
  const [errors, setErrors] = useState<Partial<Record<keyof OfferFormValues, string>>>({})

  function update<K extends keyof OfferFormValues>(key: K, val: OfferFormValues[K]) {
    setV((prev) => ({ ...prev, [key]: val }))
    if (errors[key]) setErrors((e) => ({ ...e, [key]: undefined }))
  }

  function validate(): boolean {
    const next: Partial<Record<keyof OfferFormValues, string>> = {}
    if (!v.name.trim()) next.name = 'Offer name is required'
    if (!v.description.trim()) next.description = 'Description is required for marketplace review'
    if (!v.category) next.category = 'Please select a category'
    if (v.category === 'Other' && !v.customCategory.trim())
      next.customCategory = 'Please enter a category'
    if (v.basePointsCost <= 0) next.basePointsCost = 'Points cost must be greater than 0'
    if (v.commissionPercent < 0 || v.commissionPercent > 100)
      next.commissionPercent = 'Commission must be between 0 and 100'
    setErrors(next)
    return Object.keys(next).length === 0
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!validate()) return
    onSubmit(v)
  }

  function handleSecondary() {
    if (!validate() || !secondaryAction) return
    secondaryAction.onClick(v)
  }

  const estimatedRevenue = (v.basePointsCost * (v.commissionPercent / 100)).toFixed(0)

  return (
    <form onSubmit={handleSubmit} className="space-y-8 max-w-3xl">
      <FormSection title="Offer basics">
        <FormField label="Offer name" htmlFor="o-name" required error={errors.name}>
          <Input
            id="o-name"
            value={v.name}
            onChange={(e) => update('name', e.target.value)}
            placeholder="e.g. 20% Off Your Next Purchase"
            aria-invalid={!!errors.name}
          />
        </FormField>

        <FormField
          label="Description"
          htmlFor="o-desc"
          required
          helper="Clear description helps the review team approve faster and tenants understand what they're offering."
          error={errors.description}
        >
          <Textarea
            id="o-desc"
            rows={3}
            value={v.description}
            onChange={(e) => update('description', e.target.value)}
            placeholder="Describe the offer, how it works, and any restrictions"
            aria-invalid={!!errors.description}
          />
        </FormField>

        <FormField label="Offer image" optional helper="JPG or PNG, min 400×400px. Shown in the marketplace.">
          <div className="flex items-center gap-3 rounded-md border border-dashed border-border bg-surface-muted p-4">
            {v.imageUrl ? (
              <img
                src={v.imageUrl}
                alt="Offer"
                className="size-16 rounded-md border border-border object-cover"
              />
            ) : (
              <div className="size-16 rounded-md border border-border bg-background flex items-center justify-center shrink-0">
                <Gift className="size-6 text-muted-foreground" />
              </div>
            )}
            <div className="flex-1">
              <Input
                value={v.imageUrl}
                onChange={(e) => update('imageUrl', e.target.value)}
                placeholder="https://..."
                className="max-w-md h-8 text-xs"
              />
              <p className="text-xs text-muted-foreground mt-1">Paste an image URL (prototype only).</p>
            </div>
          </div>
        </FormField>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <FormField label="Category" htmlFor="o-cat" required error={errors.category}>
            <Select value={v.category} onValueChange={(val) => update('category', val)}>
              <SelectTrigger id="o-cat" aria-invalid={!!errors.category}>
                <SelectValue placeholder="Choose a category" />
              </SelectTrigger>
              <SelectContent>
                {REWARD_CATEGORIES.map((c) => (
                  <SelectItem key={c} value={c}>
                    {c}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </FormField>

          {v.category === 'Other' && (
            <FormField
              label="Custom category"
              htmlFor="o-custom-cat"
              required
              error={errors.customCategory}
            >
              <Input
                id="o-custom-cat"
                value={v.customCategory}
                onChange={(e) => update('customCategory', e.target.value)}
                placeholder="e.g. Wellness, Fitness"
                aria-invalid={!!errors.customCategory}
              />
            </FormField>
          )}
        </div>
      </FormSection>

      <FormSection title="Fulfillment">
        <FormField label="How is this offer fulfilled?" required>
          <RadioCards
            value={v.fulfillment}
            onChange={(val) => update('fulfillment', val)}
            columns={1}
            options={[
              {
                value: 'Voucher',
                label: 'Voucher code',
                description: 'You provide pre-generated codes for members',
              },
              {
                value: 'Generated Code',
                label: 'Auto-generated code',
                description: 'LoyalX generates unique codes on the fly (API integration required)',
              },
              {
                value: 'Physical',
                label: 'Physical item',
                description: 'Members pick up in-store or you handle shipping',
              },
            ]}
          />
        </FormField>
      </FormSection>

      <FormSection title="Pricing & commission">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <FormField
            label="Base points cost"
            htmlFor="o-cost"
            required
            helper="Suggested redemption cost. Tenants can adjust within a range."
            error={errors.basePointsCost}
          >
            <Input
              id="o-cost"
              type="number"
              min="1"
              value={v.basePointsCost}
              onChange={(e) => update('basePointsCost', Number(e.target.value) || 0)}
              className="tabular-nums"
              aria-invalid={!!errors.basePointsCost}
            />
          </FormField>
          <FormField
            label="Commission rate (%)"
            htmlFor="o-commission"
            required
            helper="Percentage LoyalX keeps per redemption."
            error={errors.commissionPercent}
          >
            <div className="flex items-center gap-2">
              <Input
                id="o-commission"
                type="number"
                min="0"
                max="100"
                step="0.5"
                value={v.commissionPercent}
                onChange={(e) => update('commissionPercent', Number(e.target.value) || 0)}
                className="tabular-nums"
                aria-invalid={!!errors.commissionPercent}
              />
              <span className="text-sm text-muted-foreground">%</span>
            </div>
          </FormField>
        </div>
        <CalloutInfo>
          <strong>Your take per redemption:</strong>{' '}
          <span className="font-mono tabular-nums">
            {v.basePointsCost} pts − {v.commissionPercent}% ={' '}
            {(v.basePointsCost - Number(estimatedRevenue)).toFixed(0)} pts in value to you
          </span>
        </CalloutInfo>
      </FormSection>

      <FormSection
        title="Terms & conditions"
        description="Rules that will appear alongside your offer in the marketplace."
      >
        <FormField label="Terms" htmlFor="o-terms" optional>
          <Textarea
            id="o-terms"
            rows={3}
            value={v.termsAndConditions}
            onChange={(e) => update('termsAndConditions', e.target.value)}
            placeholder="e.g. Valid for 30 days. One per customer per visit. Not combinable with other offers."
          />
        </FormField>
      </FormSection>

      {!isEdit && (
        <CalloutInfo>
          New offers save as <strong>Draft</strong>. Use <em>Submit for Review</em> to send to the
          LoyalX approval team — typically takes 1-2 business days.
        </CalloutInfo>
      )}

      <FormActions>
        <Button type="button" variant="ghost" onClick={onCancel}>
          Cancel
        </Button>
        {secondaryAction && (
          <Button type="button" variant="outline" onClick={handleSecondary}>
            {secondaryAction.label}
          </Button>
        )}
        <Button type="submit">{submitLabel}</Button>
      </FormActions>
    </form>
  )
}
