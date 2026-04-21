import { useState } from 'react'
import { ChevronDown, ChevronRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Checkbox } from '@/components/ui/checkbox'
import { Label } from '@/components/ui/label'
import { FormSection, FormField, FormActions } from '@/components/prototype/forms/FormSection'
import { RadioCards } from '@/components/prototype/forms/RadioCards'
import { ColorPicker } from '@/components/prototype/forms/ColorPicker'
import { TagInput } from '@/components/prototype/forms/TagInput'
import { TierBoundaryMap } from './TierBoundaryMap'
import { useEntities } from '@/stores/entity-store'
import { formatPoints } from '@/lib/format'
import type { QualificationMethod } from '@/fixtures'

export interface TierFormValues {
  name: string
  description: string
  priority: number
  color: string
  qualificationMethod: QualificationMethod
  minPoints: number
  maxPoints: number
  minLifetimeEarned: number
  multiplier: number
  exclusiveRewardIds: string[]
  customBenefits: string[]
  gracePeriodDays: number
}

export const DEFAULT_TIER_VALUES: TierFormValues = {
  name: '',
  description: '',
  priority: 1,
  color: '#C0C0C0',
  qualificationMethod: 'both',
  minPoints: 0,
  maxPoints: 999,
  minLifetimeEarned: 0,
  multiplier: 1.0,
  exclusiveRewardIds: [],
  customBenefits: [],
  gracePeriodDays: 0,
}

const COMMON_BENEFIT_SUGGESTIONS = [
  'Priority support',
  'Free delivery',
  'Early access',
  'Exclusive events',
  'Birthday gift',
  'Personal shopper',
  'Extended returns',
  'VIP concierge',
  'Dedicated account manager',
]

interface TierFormProps {
  defaultValues?: Partial<TierFormValues>
  submitLabel: string
  onSubmit: (values: TierFormValues) => void
  onCancel: () => void
  editingId?: string // when editing, we exclude this tier from the boundary map
}

export function TierForm({
  defaultValues,
  submitLabel,
  onSubmit,
  onCancel,
  editingId,
}: TierFormProps) {
  const [v, setV] = useState<TierFormValues>({ ...DEFAULT_TIER_VALUES, ...defaultValues })
  const [errors, setErrors] = useState<Partial<Record<keyof TierFormValues, string>>>({})
  const [downgradeOpen, setDowngradeOpen] = useState(false)

  const allTiers = useEntities((s) => s.tiers)
  const allRewards = useEntities((s) => s.rewards)

  // Suggest next priority level when creating
  const suggestedPriority = defaultValues?.priority
    ? defaultValues.priority
    : allTiers.length > 0
      ? Math.max(...allTiers.map((t) => t.priority)) + 1
      : 1

  // Pre-populate priority on first render if creating a new tier
  useState(() => {
    if (!defaultValues?.priority && v.priority === 1 && allTiers.length > 0) {
      setV((prev) => ({ ...prev, priority: suggestedPriority }))
    }
  })

  function update<K extends keyof TierFormValues>(key: K, val: TierFormValues[K]) {
    setV((prev) => ({ ...prev, [key]: val }))
    if (errors[key]) setErrors((e) => ({ ...e, [key]: undefined }))
  }

  function toggleReward(rewardId: string) {
    update(
      'exclusiveRewardIds',
      v.exclusiveRewardIds.includes(rewardId)
        ? v.exclusiveRewardIds.filter((id) => id !== rewardId)
        : [...v.exclusiveRewardIds, rewardId]
    )
  }

  function validate(): boolean {
    const next: Partial<Record<keyof TierFormValues, string>> = {}
    if (!v.name.trim()) next.name = 'Tier name is required'
    if (v.priority < 1) next.priority = 'Priority must be 1 or greater'

    const needsBalance = v.qualificationMethod === 'balance' || v.qualificationMethod === 'both'
    if (needsBalance && v.maxPoints <= v.minPoints) {
      next.maxPoints = 'Maximum must be greater than minimum'
    }
    if (v.multiplier <= 0) next.multiplier = 'Multiplier must be greater than 0'
    setErrors(next)
    return Object.keys(next).length === 0
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!validate()) return
    onSubmit(v)
  }

  const showBalance = v.qualificationMethod === 'balance' || v.qualificationMethod === 'both'
  const showLifetime = v.qualificationMethod === 'lifetime' || v.qualificationMethod === 'both'

  return (
    <form onSubmit={handleSubmit} className="space-y-8 max-w-3xl">
      {/* Section 1: Identity */}
      <FormSection title="Tier identity">
        <div className="grid grid-cols-1 md:grid-cols-[1fr_200px] gap-4">
          <FormField label="Tier name" htmlFor="t-name" required error={errors.name}>
            <Input
              id="t-name"
              value={v.name}
              onChange={(e) => update('name', e.target.value)}
              placeholder="e.g. Gold"
              aria-invalid={!!errors.name}
            />
          </FormField>
          <FormField
            label="Tier level"
            htmlFor="t-priority"
            required
            helper="1 = lowest, higher = premium"
            error={errors.priority}
          >
            <Input
              id="t-priority"
              type="number"
              min="1"
              value={v.priority}
              onChange={(e) => update('priority', Number(e.target.value) || 1)}
              className="tabular-nums"
              aria-invalid={!!errors.priority}
            />
          </FormField>
        </div>

        <FormField label="Description" htmlFor="t-desc" optional>
          <Textarea
            id="t-desc"
            rows={2}
            value={v.description}
            onChange={(e) => update('description', e.target.value)}
            placeholder="e.g. For our most valued customers — 2x earning on all purchases"
          />
        </FormField>

        <FormField label="Tier color" helper="Used for member cards, badges, and UI accents.">
          <ColorPicker value={v.color} onChange={(c) => update('color', c)} />
        </FormField>
      </FormSection>

      {/* Section 2: Qualification */}
      <FormSection
        title="Qualification rules"
        description="How do members qualify for this tier?"
      >
        <FormField label="Qualification method" required>
          <RadioCards
            value={v.qualificationMethod}
            onChange={(val) => update('qualificationMethod', val)}
            columns={3}
            orientation="vertical"
            options={[
              {
                value: 'balance',
                label: 'Points balance',
                description: 'Qualify based on current points balance',
              },
              {
                value: 'lifetime',
                label: 'Lifetime earned',
                description: 'Qualify based on total points ever earned',
              },
              {
                value: 'both',
                label: 'Both',
                description: 'Must meet balance AND lifetime thresholds',
              },
            ]}
          />
        </FormField>

        {showBalance && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <FormField
              label="Minimum balance"
              htmlFor="t-min"
              required
              helper="Member must have at least this many points."
            >
              <Input
                id="t-min"
                type="number"
                min="0"
                value={v.minPoints}
                onChange={(e) => update('minPoints', Number(e.target.value) || 0)}
                className="tabular-nums"
              />
            </FormField>
            <FormField
              label="Maximum balance"
              htmlFor="t-max"
              required
              helper="Members above this move to the next tier."
              error={errors.maxPoints}
            >
              <Input
                id="t-max"
                type="number"
                min="0"
                value={v.maxPoints}
                onChange={(e) => update('maxPoints', Number(e.target.value) || 0)}
                className="tabular-nums"
                aria-invalid={!!errors.maxPoints}
              />
            </FormField>
          </div>
        )}

        {showLifetime && (
          <FormField
            label="Minimum lifetime earned"
            htmlFor="t-lifetime"
            required
            helper="Total points earned since joining, regardless of current balance."
          >
            <Input
              id="t-lifetime"
              type="number"
              min="0"
              value={v.minLifetimeEarned}
              onChange={(e) => update('minLifetimeEarned', Number(e.target.value) || 0)}
              className="tabular-nums max-w-xs"
            />
          </FormField>
        )}

        {/* Tier boundary visualization */}
        {showBalance && (
          <TierBoundaryMap
            tiers={allTiers}
            currentDraft={{
              name: v.name || 'New tier',
              color: v.color,
              minPoints: v.minPoints,
              maxPoints: v.maxPoints,
              priority: v.priority,
            }}
            currentId={editingId}
          />
        )}
      </FormSection>

      {/* Section 3: Benefits */}
      <FormSection
        title="Tier benefits"
        description="What members get for reaching this tier."
      >
        <FormField
          label="Earning multiplier"
          htmlFor="t-mult"
          helper="Members in this tier earn points at this multiplier. 1.0 = standard, 2.0 = double points."
          error={errors.multiplier}
        >
          <div className="flex items-center gap-2">
            <Input
              id="t-mult"
              type="number"
              step="0.1"
              min="0.1"
              max="5"
              value={v.multiplier}
              onChange={(e) => update('multiplier', Number(e.target.value) || 1)}
              className="w-24 tabular-nums"
              aria-invalid={!!errors.multiplier}
            />
            <span className="text-sm text-muted-foreground">×</span>
            <span className="text-xs text-muted-foreground ml-2">
              A ৳1,000 purchase earning 10 points will credit{' '}
              <strong className="font-mono">{formatPoints(Math.round(10 * v.multiplier))} points</strong> at this tier
            </span>
          </div>
        </FormField>

        {allRewards.length > 0 && (
          <FormField
            label="Tier-exclusive rewards"
            optional
            helper="Only members in this tier (or above) can see and redeem these rewards."
          >
            <div className="rounded-md border border-border p-3 space-y-2 max-h-56 overflow-y-auto">
              {allRewards.map((r) => (
                <div key={r.id} className="flex items-start gap-2">
                  <Checkbox
                    id={`rwd-${r.id}`}
                    checked={v.exclusiveRewardIds.includes(r.id)}
                    onCheckedChange={() => toggleReward(r.id)}
                    className="mt-0.5"
                  />
                  <Label
                    htmlFor={`rwd-${r.id}`}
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
            </div>
          </FormField>
        )}

        <FormField
          label="Additional benefits"
          optional
          helper="Labels shown on the member's tier card. Display only — no system behavior attached."
        >
          <TagInput
            value={v.customBenefits}
            onChange={(tags) => update('customBenefits', tags)}
            placeholder="Type and press Enter — e.g. Priority Support"
            suggestions={COMMON_BENEFIT_SUGGESTIONS}
          />
        </FormField>
      </FormSection>

      {/* Section 4: Downgrade rules (collapsed) */}
      <section className="space-y-4">
        <button
          type="button"
          onClick={() => setDowngradeOpen((o) => !o)}
          className="flex items-center gap-2 text-base font-semibold"
        >
          {downgradeOpen ? (
            <ChevronDown className="size-4" />
          ) : (
            <ChevronRight className="size-4" />
          )}
          Downgrade rules
          <span className="text-xs font-normal text-muted-foreground">(optional)</span>
        </button>

        {downgradeOpen && (
          <div className="space-y-4 pl-6">
            <FormField
              label="Grace period"
              htmlFor="grace"
              optional
              helper="After a member falls below the threshold, how long before they're downgraded. Leave at 0 for immediate downgrade."
            >
              <div className="flex items-center gap-2">
                <Input
                  id="grace"
                  type="number"
                  min="0"
                  value={v.gracePeriodDays}
                  onChange={(e) => update('gracePeriodDays', Number(e.target.value) || 0)}
                  className="w-32 tabular-nums"
                />
                <span className="text-sm text-muted-foreground">days</span>
              </div>
            </FormField>
          </div>
        )}
      </section>

      <FormActions>
        <Button type="button" variant="ghost" onClick={onCancel}>
          Cancel
        </Button>
        <Button type="submit">{submitLabel}</Button>
      </FormActions>
    </form>
  )
}
