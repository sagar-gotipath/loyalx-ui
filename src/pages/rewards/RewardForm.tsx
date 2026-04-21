import { useState } from 'react'
import { ChevronDown, ChevronRight, Upload, Sparkles, Gift, Package, Link2, Layers } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Switch } from '@/components/ui/switch'
import { Checkbox } from '@/components/ui/checkbox'
import { Label } from '@/components/ui/label'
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
import { useEntities } from '@/stores/entity-store'
import { formatPoints } from '@/lib/format'
import {
  MOCK_PARTNERS,
  REWARD_CATEGORIES,
  type RewardFulfillment,
  type RewardType,
  type RewardSource,
  type PricingType,
  type RedemptionPeriod,
} from '@/fixtures'

export interface RewardFormValues {
  // Basics
  name: string
  description: string
  imageUrl: string
  category: string
  customCategory: string
  termsAndConditions: string
  // Type & Fulfillment
  rewardType: RewardType
  bundleItemIds: string[]
  source: RewardSource
  partnerId: string
  fulfillment: RewardFulfillment
  // Pricing & Inventory
  pricingType: PricingType
  pointsCost: number
  tierPricing: Record<string, number>
  unlimitedStock: boolean
  stock: number
  hasRedemptionLimit: boolean
  redemptionLimitCount: number
  redemptionLimitPeriod: RedemptionPeriod
  availableTierIds: string[]
  // Availability
  sku: string
  startDate: string
  endDate: string
}

export const DEFAULT_REWARD_VALUES: RewardFormValues = {
  name: '',
  description: '',
  imageUrl: '',
  category: '',
  customCategory: '',
  termsAndConditions: '',
  rewardType: 'single',
  bundleItemIds: [],
  source: 'self',
  partnerId: '',
  fulfillment: 'Voucher',
  pricingType: 'fixed',
  pointsCost: 100,
  tierPricing: {},
  unlimitedStock: true,
  stock: 0,
  hasRedemptionLimit: false,
  redemptionLimitCount: 1,
  redemptionLimitPeriod: 'day',
  availableTierIds: [],
  sku: '',
  startDate: '',
  endDate: '',
}

function generateSku(name: string, category: string): string {
  const clean = (s: string) =>
    s
      .toUpperCase()
      .replace(/[^A-Z0-9]+/g, '')
      .slice(0, 8) || 'RWD'
  const namePart = clean(name)
  const catPart = category ? clean(category).slice(0, 4) : 'GEN'
  const rand = Math.floor(Math.random() * 9000 + 1000)
  return `RWD-${catPart}-${namePart}-${rand}`
}

interface RewardFormProps {
  defaultValues?: Partial<RewardFormValues>
  submitLabel: string
  onSubmit: (values: RewardFormValues) => void
  onCancel: () => void
  editingId?: string
}

export function RewardForm({
  defaultValues,
  submitLabel,
  onSubmit,
  onCancel,
  editingId,
}: RewardFormProps) {
  const [v, setV] = useState<RewardFormValues>({ ...DEFAULT_REWARD_VALUES, ...defaultValues })
  const [errors, setErrors] = useState<Partial<Record<keyof RewardFormValues, string>>>({})
  const [availabilityOpen, setAvailabilityOpen] = useState(false)

  const allTiers = useEntities((s) => s.tiers)
  const allRewards = useEntities((s) => s.rewards)
  const availableForBundle = allRewards.filter((r) => r.id !== editingId && r.rewardType !== 'bundle')

  function update<K extends keyof RewardFormValues>(key: K, val: RewardFormValues[K]) {
    setV((prev) => ({ ...prev, [key]: val }))
    if (errors[key]) setErrors((e) => ({ ...e, [key]: undefined }))
  }

  function toggleBundle(id: string) {
    update(
      'bundleItemIds',
      v.bundleItemIds.includes(id)
        ? v.bundleItemIds.filter((x) => x !== id)
        : [...v.bundleItemIds, id]
    )
  }

  function toggleTierRestriction(id: string) {
    update(
      'availableTierIds',
      v.availableTierIds.includes(id)
        ? v.availableTierIds.filter((x) => x !== id)
        : [...v.availableTierIds, id]
    )
  }

  function setTierPrice(tierId: string, price: number) {
    update('tierPricing', { ...v.tierPricing, [tierId]: price })
  }

  function handleGenerateSku() {
    update('sku', generateSku(v.name, v.category))
  }

  function validate(): boolean {
    const next: Partial<Record<keyof RewardFormValues, string>> = {}
    if (!v.name.trim()) next.name = 'Reward name is required'
    if (v.rewardType === 'bundle' && v.bundleItemIds.length < 2) {
      next.bundleItemIds = 'Bundle must contain at least 2 rewards'
    }
    if (v.source === 'partner' && !v.partnerId) {
      next.partnerId = 'Please select a partner'
    }
    if (v.pricingType === 'fixed' && v.pointsCost <= 0) {
      next.pointsCost = 'Points cost must be greater than 0'
    }
    if (v.category === 'Other' && !v.customCategory.trim()) {
      next.customCategory = 'Please enter a category'
    }
    if (v.startDate && v.endDate && v.endDate < v.startDate) {
      next.endDate = 'End date must be after start date'
    }
    setErrors(next)
    return Object.keys(next).length === 0
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!validate()) return
    onSubmit(v)
  }

  const isBundle = v.rewardType === 'bundle'
  const isPartner = v.source === 'partner'
  const isDynamic = v.pricingType === 'dynamic'

  const bundleTotalValue = v.bundleItemIds.reduce((sum, id) => {
    const r = availableForBundle.find((x) => x.id === id)
    return sum + (r?.pointsCost ?? 0)
  }, 0)

  return (
    <form onSubmit={handleSubmit} className="space-y-8 max-w-3xl">
      {/* Section 1: Reward Basics */}
      <FormSection title="Reward basics">
        <FormField label="Reward name" htmlFor="r-name" required error={errors.name}>
          <Input
            id="r-name"
            value={v.name}
            onChange={(e) => update('name', e.target.value)}
            placeholder="e.g. Free Coffee, 20% Off Next Order"
            aria-invalid={!!errors.name}
          />
        </FormField>

        <FormField
          label="Description"
          htmlFor="r-desc"
          optional
          helper="What the customer gets when they redeem this reward."
        >
          <Textarea
            id="r-desc"
            rows={2}
            value={v.description}
            onChange={(e) => update('description', e.target.value)}
            placeholder="Describe this reward for your members"
          />
        </FormField>

        <FormField label="Reward image" optional helper="JPG or PNG, min 400×400px. Shown in the rewards catalog.">
          <div className="flex items-center gap-3 rounded-md border border-dashed border-border bg-surface-muted p-4">
            {v.imageUrl ? (
              <img
                src={v.imageUrl}
                alt="Reward"
                className="size-16 rounded-md border border-border object-cover"
              />
            ) : (
              <div className="size-16 rounded-md border border-border bg-background flex items-center justify-center shrink-0">
                <Gift className="size-6 text-muted-foreground" />
              </div>
            )}
            <div className="flex-1">
              <p className="text-sm font-medium">No image uploaded</p>
              <p className="text-xs text-muted-foreground mt-0.5">
                In the prototype, paste any image URL below.
              </p>
              <Input
                value={v.imageUrl}
                onChange={(e) => update('imageUrl', e.target.value)}
                placeholder="https://..."
                className="mt-2 max-w-md h-8 text-xs"
              />
            </div>
            <Button type="button" variant="outline" size="sm" disabled>
              <Upload />
              Upload
            </Button>
          </div>
        </FormField>

        <div className="grid grid-cols-1 md:grid-cols-[1fr_1fr] gap-4">
          <FormField label="Category" htmlFor="r-cat" helper="Groups rewards in the catalog.">
            <Select value={v.category} onValueChange={(val) => update('category', val)}>
              <SelectTrigger id="r-cat">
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
            <FormField label="Custom category" htmlFor="r-custom-cat" required error={errors.customCategory}>
              <Input
                id="r-custom-cat"
                value={v.customCategory}
                onChange={(e) => update('customCategory', e.target.value)}
                placeholder="e.g. Wellness, Fitness, Books"
                aria-invalid={!!errors.customCategory}
              />
            </FormField>
          )}
        </div>
      </FormSection>

      {/* Section 2: Type & Fulfillment */}
      <FormSection title="Type & fulfillment" description="What is this reward and how is it delivered?">
        <FormField label="Reward type" required>
          <RadioCards
            value={v.rewardType}
            onChange={(val) => update('rewardType', val)}
            columns={2}
            options={[
              {
                value: 'single',
                label: 'Single reward',
                description: 'One reward item',
                icon: Gift,
              },
              {
                value: 'bundle',
                label: 'Bundle',
                description: 'Combine multiple rewards into a package',
                icon: Layers,
              },
            ]}
          />
        </FormField>

        {isBundle && (
          <FormField
            label="Rewards in this bundle"
            required
            helper="Pick 2 or more existing rewards to combine."
            error={errors.bundleItemIds}
          >
            {availableForBundle.length === 0 ? (
              <CalloutInfo>
                You need at least 2 existing rewards to create a bundle. Create single rewards first.
              </CalloutInfo>
            ) : (
              <div className="rounded-md border border-border p-3 space-y-2 max-h-64 overflow-y-auto">
                {availableForBundle.map((r) => (
                  <div key={r.id} className="flex items-start gap-2">
                    <Checkbox
                      id={`b-${r.id}`}
                      checked={v.bundleItemIds.includes(r.id)}
                      onCheckedChange={() => toggleBundle(r.id)}
                      className="mt-0.5"
                    />
                    <Label
                      htmlFor={`b-${r.id}`}
                      className="font-normal cursor-pointer flex-1 flex items-center justify-between gap-2"
                    >
                      <span>
                        {r.name}
                        <span className="text-muted-foreground ml-2 text-xs">
                          {formatPoints(r.pointsCost)} pts · {r.type}
                        </span>
                      </span>
                    </Label>
                  </div>
                ))}
                {v.bundleItemIds.length > 0 && (
                  <div className="pt-2 mt-2 border-t border-border text-xs">
                    <span className="text-muted-foreground">Combined value: </span>
                    <span className="font-mono font-medium tabular-nums">
                      {formatPoints(bundleTotalValue)} pts
                    </span>
                    <span className="text-muted-foreground">
                      {' '}· {v.bundleItemIds.length} items
                    </span>
                  </div>
                )}
              </div>
            )}
          </FormField>
        )}

        <FormField label="Source" required>
          <RadioCards
            value={v.source}
            onChange={(val) => update('source', val)}
            columns={2}
            options={[
              {
                value: 'self',
                label: 'Self',
                description: 'You provide and fulfill this reward',
                icon: Package,
              },
              {
                value: 'partner',
                label: 'Partner',
                description: 'Fulfilled by a marketplace partner',
                icon: Link2,
              },
            ]}
          />
        </FormField>

        {isPartner && (
          <FormField
            label="Partner"
            htmlFor="r-partner"
            required
            helper="Select the partner who fulfills this reward."
            error={errors.partnerId}
          >
            <Select value={v.partnerId} onValueChange={(val) => update('partnerId', val)}>
              <SelectTrigger id="r-partner" aria-invalid={!!errors.partnerId}>
                <SelectValue placeholder="Choose a partner" />
              </SelectTrigger>
              <SelectContent>
                {MOCK_PARTNERS.map((p) => (
                  <SelectItem key={p.id} value={p.id}>
                    <div className="flex flex-col">
                      <span>{p.name}</span>
                      <span className="text-xs text-muted-foreground">{p.category}</span>
                    </div>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </FormField>
        )}

        <FormField label="Fulfillment" required>
          <RadioCards
            value={v.fulfillment}
            onChange={(val) => update('fulfillment', val)}
            columns={1}
            options={[
              {
                value: 'Voucher',
                label: 'Voucher code',
                description: 'Pre-uploaded codes distributed one per redemption',
              },
              {
                value: 'Generated Code',
                label: 'Auto-generated code',
                description: 'System generates unique codes on the fly',
              },
              {
                value: 'Physical',
                label: 'Physical item',
                description: 'Requires shipping or in-store pickup',
              },
            ]}
          />
        </FormField>

        {v.fulfillment === 'Voucher' && (
          <CalloutInfo>
            After creating this reward, upload voucher codes from the{' '}
            <strong>Voucher Codes</strong> page.
          </CalloutInfo>
        )}
      </FormSection>

      {/* Section 3: Pricing & Inventory */}
      <FormSection title="Pricing & inventory">
        <FormField label="Pricing type" required>
          <RadioCards
            value={v.pricingType}
            onChange={(val) => update('pricingType', val)}
            columns={2}
            options={[
              {
                value: 'fixed',
                label: 'Fixed',
                description: 'Same point cost for all members',
              },
              {
                value: 'dynamic',
                label: 'Dynamic',
                description: 'Different cost by tier',
                icon: Sparkles,
              },
            ]}
          />
        </FormField>

        {!isDynamic ? (
          <FormField
            label="Points cost"
            htmlFor="r-cost"
            required
            helper="How many points a member needs to redeem this reward."
            error={errors.pointsCost}
          >
            <Input
              id="r-cost"
              type="number"
              min="1"
              value={v.pointsCost}
              onChange={(e) => update('pointsCost', Number(e.target.value) || 0)}
              className="w-40 tabular-nums"
              aria-invalid={!!errors.pointsCost}
            />
          </FormField>
        ) : (
          <FormField
            label="Points cost by tier"
            required
            helper="Set different redemption costs for each tier. Higher tiers typically pay fewer points."
          >
            {allTiers.length === 0 ? (
              <CalloutInfo>Create tiers first to use dynamic pricing.</CalloutInfo>
            ) : (
              <div className="rounded-md border border-border overflow-hidden">
                <table className="w-full">
                  <thead className="bg-muted/50 border-b border-border">
                    <tr>
                      <th className="text-left px-3 py-2 text-xs font-medium text-muted-foreground">
                        Tier
                      </th>
                      <th className="text-right px-3 py-2 text-xs font-medium text-muted-foreground">
                        Points cost
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {[...allTiers]
                      .sort((a, b) => a.priority - b.priority)
                      .map((t) => (
                        <tr key={t.id} className="border-b border-border last:border-0">
                          <td className="px-3 py-2">
                            <div className="flex items-center gap-2">
                              <span
                                className="size-3 rounded-sm border border-border shrink-0"
                                style={{ background: t.color ?? '#A3A3A3' }}
                              />
                              <span className="text-sm font-medium">{t.name}</span>
                            </div>
                          </td>
                          <td className="px-3 py-2 text-right">
                            <Input
                              type="number"
                              min="0"
                              value={v.tierPricing[t.id] ?? ''}
                              onChange={(e) => setTierPrice(t.id, Number(e.target.value) || 0)}
                              className="w-32 ml-auto tabular-nums h-8"
                              placeholder={String(v.pointsCost)}
                            />
                          </td>
                        </tr>
                      ))}
                  </tbody>
                </table>
              </div>
            )}
          </FormField>
        )}

        <FormField label="Inventory">
          <div className="flex items-center gap-3 mb-3">
            <Switch
              id="unlimited-stock"
              checked={v.unlimitedStock}
              onCheckedChange={(val) => update('unlimitedStock', val)}
            />
            <Label htmlFor="unlimited-stock" className="font-normal cursor-pointer">
              Unlimited stock
            </Label>
          </div>
          {!v.unlimitedStock && (
            <div className="pl-11 space-y-1.5">
              <Label htmlFor="r-stock" className="text-sm">
                Available stock
              </Label>
              <Input
                id="r-stock"
                type="number"
                min="0"
                value={v.stock}
                onChange={(e) => update('stock', Number(e.target.value) || 0)}
                className="w-40 tabular-nums"
              />
              <p className="text-xs text-muted-foreground">
                Reward is hidden from the catalog when stock reaches 0.
              </p>
            </div>
          )}
        </FormField>

        <FormField label="Redemption limit per member">
          <div className="flex items-center gap-3 mb-3">
            <Switch
              id="has-limit"
              checked={v.hasRedemptionLimit}
              onCheckedChange={(val) => update('hasRedemptionLimit', val)}
            />
            <Label htmlFor="has-limit" className="font-normal cursor-pointer">
              Limit how often each member can redeem
            </Label>
          </div>
          {v.hasRedemptionLimit && (
            <div className="pl-11">
              <div className="flex items-center gap-2 text-sm">
                <Input
                  type="number"
                  min="1"
                  value={v.redemptionLimitCount}
                  onChange={(e) => update('redemptionLimitCount', Number(e.target.value) || 1)}
                  className="w-20 tabular-nums"
                />
                <span className="text-muted-foreground">per</span>
                <Select
                  value={v.redemptionLimitPeriod}
                  onValueChange={(val) => update('redemptionLimitPeriod', val as RedemptionPeriod)}
                >
                  <SelectTrigger className="w-32">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="day">day</SelectItem>
                    <SelectItem value="week">week</SelectItem>
                    <SelectItem value="month">month</SelectItem>
                    <SelectItem value="lifetime">lifetime</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          )}
        </FormField>

        {allTiers.length > 0 && (
          <FormField
            label="Tier restriction"
            optional
            helper="Only members in selected tiers can see and redeem this reward. Leave all unchecked for all tiers."
          >
            <div className="rounded-md border border-border p-3 space-y-2 max-w-md">
              {[...allTiers]
                .sort((a, b) => a.priority - b.priority)
                .map((t) => (
                  <div key={t.id} className="flex items-center gap-2">
                    <Checkbox
                      id={`tier-${t.id}`}
                      checked={v.availableTierIds.includes(t.id)}
                      onCheckedChange={() => toggleTierRestriction(t.id)}
                    />
                    <Label
                      htmlFor={`tier-${t.id}`}
                      className="font-normal cursor-pointer flex items-center gap-2"
                    >
                      <span
                        className="size-3 rounded-sm border border-border shrink-0"
                        style={{ background: t.color ?? '#A3A3A3' }}
                      />
                      {t.name}
                      <span className="text-xs text-muted-foreground">Level {t.priority}</span>
                    </Label>
                  </div>
                ))}
            </div>
          </FormField>
        )}
      </FormSection>

      {/* Section 4: Availability (collapsed) */}
      <section className="space-y-4">
        <button
          type="button"
          onClick={() => setAvailabilityOpen((o) => !o)}
          className="flex items-center gap-2 text-base font-semibold"
        >
          {availabilityOpen ? (
            <ChevronDown className="size-4" />
          ) : (
            <ChevronRight className="size-4" />
          )}
          Availability & SKU
          <span className="text-xs font-normal text-muted-foreground">(optional)</span>
        </button>

        {availabilityOpen && (
          <div className="space-y-4 pl-6">
            <FormField
              label="SKU"
              htmlFor="r-sku"
              optional
              helper="Internal reference code. Auto-generated if left blank."
            >
              <div className="flex items-center gap-2">
                <Input
                  id="r-sku"
                  value={v.sku}
                  onChange={(e) => update('sku', e.target.value)}
                  placeholder="e.g. RWD-COFFEE-001"
                  className="font-mono text-sm max-w-sm"
                />
                <Button type="button" variant="outline" size="sm" onClick={handleGenerateSku}>
                  Generate
                </Button>
              </div>
            </FormField>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <FormField
                label="Available from"
                htmlFor="r-start"
                optional
                helper="Leave blank to publish immediately."
              >
                <Input
                  id="r-start"
                  type="date"
                  value={v.startDate}
                  onChange={(e) => update('startDate', e.target.value)}
                />
              </FormField>
              <FormField
                label="Available until"
                htmlFor="r-end"
                optional
                helper="Leave blank for no expiry."
                error={errors.endDate}
              >
                <Input
                  id="r-end"
                  type="date"
                  value={v.endDate}
                  onChange={(e) => update('endDate', e.target.value)}
                  aria-invalid={!!errors.endDate}
                />
              </FormField>
            </div>
          </div>
        )}
      </section>

      {/* Terms & Conditions at bottom */}
      <FormSection title="Terms & conditions" description="Rules members must follow when redeeming.">
        <FormField label="Terms" htmlFor="r-terms" optional>
          <Textarea
            id="r-terms"
            rows={3}
            value={v.termsAndConditions}
            onChange={(e) => update('termsAndConditions', e.target.value)}
            placeholder="e.g. Valid for 30 days. One per customer per day. Not combinable with other offers."
          />
        </FormField>
      </FormSection>

      <FormActions>
        <Button type="button" variant="ghost" onClick={onCancel}>
          Cancel
        </Button>
        <Button type="submit">{submitLabel}</Button>
      </FormActions>
    </form>
  )
}
