import { useState } from 'react'
import { ChevronDown, ChevronRight, Lock } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { FormSection, FormField, FormActions } from '@/components/prototype/forms/FormSection'
import { RadioCards, type RadioCardOption } from '@/components/prototype/forms/RadioCards'
import { RULE_TYPE_DEFS, USES_MIN_AMOUNT } from './ruleTypes'
import { RulePreview, type PreviewValues } from './RulePreview'
import { cn } from '@/lib/utils'
import type { RuleType } from '@/stores/entity-store'

export interface RuleFormValues {
  name: string
  type: RuleType
  // Config
  pointsPerUnit: number
  unit: 'currency' | 'item'
  multiplier: number
  minAmount: number
  maxPointsPerTx: number
  dailyCap: number
  bonusPoints: number
  pointsPerLogin: number
  streakBonus: number
  referrerPoints: number
  referredPoints: number
  eventName: string
  // Schedule
  priority: number
  startsAt: string
  endsAt: string
}

export const DEFAULT_RULE_VALUES: RuleFormValues = {
  name: '',
  type: 'purchase',
  pointsPerUnit: 1,
  unit: 'currency',
  multiplier: 1,
  minAmount: 0,
  maxPointsPerTx: 0,
  dailyCap: 0,
  bonusPoints: 500,
  pointsPerLogin: 10,
  streakBonus: 0,
  referrerPoints: 500,
  referredPoints: 250,
  eventName: '',
  priority: 0,
  startsAt: '',
  endsAt: '',
}

interface RuleFormProps {
  defaultValues?: Partial<RuleFormValues>
  submitLabel: string
  pointsLabel: string
  currencySymbol: string
  onSubmit: (values: RuleFormValues) => void
  onCancel: () => void
  isEdit?: boolean
}

export function RuleForm({
  defaultValues,
  submitLabel,
  pointsLabel,
  currencySymbol,
  onSubmit,
  onCancel,
  isEdit = false,
}: RuleFormProps) {
  const [v, setV] = useState<RuleFormValues>({ ...DEFAULT_RULE_VALUES, ...defaultValues })
  const [errors, setErrors] = useState<Partial<Record<keyof RuleFormValues, string>>>({})
  const [scheduleOpen, setScheduleOpen] = useState(false)

  const pLabel = (pointsLabel || 'Points').toLowerCase()

  function update<K extends keyof RuleFormValues>(key: K, val: RuleFormValues[K]) {
    setV((prev) => ({ ...prev, [key]: val }))
    if (errors[key]) setErrors((e) => ({ ...e, [key]: undefined }))
  }

  function validate(): boolean {
    const next: Partial<Record<keyof RuleFormValues, string>> = {}
    if (!v.name.trim()) next.name = 'Rule name is required'

    if (v.type === 'purchase') {
      if (v.pointsPerUnit <= 0) next.pointsPerUnit = 'Must be greater than 0'
      if (v.multiplier <= 0) next.multiplier = 'Must be greater than 0'
    }
    if (v.type === 'custom_event') {
      if (!v.eventName.trim()) next.eventName = 'Event identifier is required'
      if (!/^[a-z_][a-z0-9_]*$/.test(v.eventName))
        next.eventName = 'Use lowercase letters, numbers, and underscores only'
    }
    if (v.startsAt && v.endsAt && v.endsAt < v.startsAt) {
      next.endsAt = 'End must be after start'
    }
    setErrors(next)
    return Object.keys(next).length === 0
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!validate()) return
    onSubmit(v)
  }

  const typeOptions: RadioCardOption<RuleType>[] = RULE_TYPE_DEFS.map((d) => ({
    value: d.value,
    label: d.label,
    description: d.description,
    icon: d.icon,
  }))

  const previewValues: PreviewValues = {
    type: v.type,
    pointsPerUnit: v.pointsPerUnit,
    unit: v.unit,
    multiplier: v.multiplier,
    minAmount: v.minAmount,
    maxPointsPerTx: v.maxPointsPerTx,
    bonusPoints: v.bonusPoints,
    pointsPerLogin: v.pointsPerLogin,
    referrerPoints: v.referrerPoints,
    referredPoints: v.referredPoints,
    eventName: v.eventName,
    pointsLabel,
    currencySymbol,
  }

  return (
    <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-8">
      <div className="space-y-8 min-w-0">
        {/* Step 1: Rule type */}
        <FormSection title="Rule type" description="What action earns points?">
          {isEdit ? (
            <div className="rounded-lg border border-border bg-surface-muted p-3 flex items-center gap-3">
              {(() => {
                const def = RULE_TYPE_DEFS.find((d) => d.value === v.type)
                if (!def) return null
                const Icon = def.icon
                return (
                  <>
                    <div className="size-8 rounded-md bg-muted flex items-center justify-center shrink-0">
                      <Icon className="size-4" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium">{def.label}</p>
                      <p className="text-xs text-muted-foreground">{def.description}</p>
                    </div>
                    <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                      <Lock className="size-3" />
                      Locked
                    </div>
                  </>
                )
              })()}
            </div>
          ) : (
            <RadioCards
              value={v.type}
              onChange={(val) => update('type', val)}
              options={typeOptions}
              columns={2}
            />
          )}
          {isEdit && (
            <p className="text-xs text-muted-foreground">
              Rule type cannot be changed after creation. Delete this rule and create a new one if
              you need to change the type.
            </p>
          )}
        </FormSection>

        {/* Step 2: Basics */}
        <FormSection title="Basics">
          <FormField
            label="Rule name"
            htmlFor="rule-name"
            required
            helper="Describe what this rule does — internal label only."
            error={errors.name}
          >
            <Input
              id="rule-name"
              value={v.name}
              onChange={(e) => update('name', e.target.value)}
              placeholder={
                v.type === 'purchase'
                  ? `e.g. 1 point per ${currencySymbol || '৳'}100 spent`
                  : v.type === 'signup_bonus'
                    ? 'e.g. Welcome bonus'
                    : v.type === 'daily_login'
                      ? 'e.g. Daily check-in reward'
                      : v.type === 'referral'
                        ? 'e.g. Refer-a-friend reward'
                        : v.type === 'birthday'
                          ? 'e.g. Birthday month bonus'
                          : v.type === 'first_purchase'
                            ? 'e.g. First order bonus'
                            : 'e.g. Article read reward'
              }
              aria-invalid={!!errors.name}
            />
          </FormField>
        </FormSection>

        {/* Step 3: Conditional config */}
        <FormSection title="Configuration">
          {v.type === 'purchase' && (
            <>
              <FormField
                label="Earn rate"
                required
                helper="How many points a customer earns for each unit."
              >
                <div className="flex items-center gap-2 flex-wrap">
                  <Input
                    type="number"
                    min="0"
                    step="0.1"
                    value={v.pointsPerUnit}
                    onChange={(e) => update('pointsPerUnit', Number(e.target.value) || 0)}
                    className="w-24 tabular-nums"
                    aria-invalid={!!errors.pointsPerUnit}
                  />
                  <span className="text-sm text-muted-foreground">
                    {pLabel} per
                  </span>
                  <Select value={v.unit} onValueChange={(val) => update('unit', val as 'currency' | 'item')}>
                    <SelectTrigger className="w-44">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="currency">Currency amount</SelectItem>
                      <SelectItem value="item">Item purchased</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                {errors.pointsPerUnit && (
                  <p className="text-xs text-destructive">{errors.pointsPerUnit}</p>
                )}
              </FormField>

              <FormField
                label="Bonus multiplier"
                htmlFor="multiplier"
                helper="Multiply the base earn rate. 1.0 = no bonus. 2.0 = double points. Leave at 1.0 for standard earning."
                error={errors.multiplier}
              >
                <div className="flex items-center gap-2">
                  <Input
                    id="multiplier"
                    type="number"
                    min="0.1"
                    max="10"
                    step="0.1"
                    value={v.multiplier}
                    onChange={(e) => update('multiplier', Number(e.target.value) || 1)}
                    className="w-24 tabular-nums"
                    aria-invalid={!!errors.multiplier}
                  />
                  <span className="text-sm text-muted-foreground">×</span>
                </div>
              </FormField>
            </>
          )}

          {(v.type === 'signup_bonus' ||
            v.type === 'birthday' ||
            v.type === 'first_purchase') && (
            <FormField
              label={
                v.type === 'signup_bonus'
                  ? 'Bonus points'
                  : v.type === 'birthday'
                    ? 'Birthday bonus'
                    : 'First purchase bonus'
              }
              htmlFor="bonus-points"
              required
              helper={
                v.type === 'signup_bonus'
                  ? 'Credited when a new member signs up.'
                  : v.type === 'birthday'
                    ? "Credited once during the member's birthday month."
                    : 'One-time bonus when a member makes their first purchase.'
              }
            >
              <div className="flex items-center gap-2">
                <Input
                  id="bonus-points"
                  type="number"
                  min="0"
                  value={v.bonusPoints}
                  onChange={(e) => update('bonusPoints', Number(e.target.value) || 0)}
                  className="w-32 tabular-nums"
                />
                <span className="text-sm text-muted-foreground">{pLabel}</span>
              </div>
            </FormField>
          )}

          {v.type === 'daily_login' && (
            <>
              <FormField
                label="Points per login"
                htmlFor="ppl"
                required
                helper="Credited once per day per member."
              >
                <div className="flex items-center gap-2">
                  <Input
                    id="ppl"
                    type="number"
                    min="0"
                    value={v.pointsPerLogin}
                    onChange={(e) => update('pointsPerLogin', Number(e.target.value) || 0)}
                    className="w-32 tabular-nums"
                  />
                  <span className="text-sm text-muted-foreground">{pLabel}</span>
                </div>
              </FormField>
              <FormField
                label="Consecutive day bonus"
                htmlFor="streak"
                optional
                helper="Extra points for logging in multiple days in a row. Leave at 0 for no streak bonus."
              >
                <div className="flex items-center gap-2">
                  <Input
                    id="streak"
                    type="number"
                    min="0"
                    value={v.streakBonus}
                    onChange={(e) => update('streakBonus', Number(e.target.value) || 0)}
                    className="w-32 tabular-nums"
                  />
                  <span className="text-sm text-muted-foreground">{pLabel}</span>
                </div>
              </FormField>
            </>
          )}

          {v.type === 'referral' && (
            <>
              <FormField
                label="Points for referrer"
                htmlFor="rp"
                required
                helper="Credited to the existing member when their referred friend completes signup."
              >
                <div className="flex items-center gap-2">
                  <Input
                    id="rp"
                    type="number"
                    min="0"
                    value={v.referrerPoints}
                    onChange={(e) => update('referrerPoints', Number(e.target.value) || 0)}
                    className="w-32 tabular-nums"
                  />
                  <span className="text-sm text-muted-foreground">{pLabel}</span>
                </div>
              </FormField>
              <FormField
                label="Points for new member"
                htmlFor="rrp"
                required
                helper="Credited to the referred member upon signup."
              >
                <div className="flex items-center gap-2">
                  <Input
                    id="rrp"
                    type="number"
                    min="0"
                    value={v.referredPoints}
                    onChange={(e) => update('referredPoints', Number(e.target.value) || 0)}
                    className="w-32 tabular-nums"
                  />
                  <span className="text-sm text-muted-foreground">{pLabel}</span>
                </div>
              </FormField>
            </>
          )}

          {v.type === 'custom_event' && (
            <>
              <FormField
                label="Event identifier"
                htmlFor="event-name"
                required
                helper="The event name your app sends via API when this action occurs."
                error={errors.eventName}
              >
                <Input
                  id="event-name"
                  value={v.eventName}
                  onChange={(e) => update('eventName', e.target.value.toLowerCase())}
                  placeholder="e.g. article_read, video_complete, survey_done"
                  className="font-mono text-sm"
                  aria-invalid={!!errors.eventName}
                />
              </FormField>
              <FormField
                label="Points per event"
                htmlFor="ppe"
                required
                helper="Credited each time your app sends this event."
              >
                <div className="flex items-center gap-2">
                  <Input
                    id="ppe"
                    type="number"
                    min="0"
                    value={v.bonusPoints}
                    onChange={(e) => update('bonusPoints', Number(e.target.value) || 0)}
                    className="w-32 tabular-nums"
                  />
                  <span className="text-sm text-muted-foreground">{pLabel}</span>
                </div>
              </FormField>
            </>
          )}
        </FormSection>

        {/* Step 4: Limits & Caps */}
        <FormSection title="Limits & caps" description="Optional safeguards.">
          {USES_MIN_AMOUNT.has(v.type) && (
            <FormField
              label="Minimum qualifying amount"
              htmlFor="min-amount"
              optional
              helper={`Transactions below this amount won't earn points. Leave at 0 for no minimum.`}
            >
              <div className="flex items-center gap-2">
                <div className="relative">
                  <Input
                    id="min-amount"
                    type="number"
                    min="0"
                    value={v.minAmount}
                    onChange={(e) => update('minAmount', Number(e.target.value) || 0)}
                    className="w-40 tabular-nums pl-7"
                  />
                  <span className="absolute left-2.5 top-1/2 -translate-y-1/2 text-xs text-muted-foreground">
                    {currencySymbol || '৳'}
                  </span>
                </div>
              </div>
            </FormField>
          )}

          <FormField
            label="Points cap (per transaction)"
            htmlFor="max-tx"
            optional
            helper="Maximum points a single transaction can earn. 0 = no cap."
          >
            <div className="flex items-center gap-2">
              <Input
                id="max-tx"
                type="number"
                min="0"
                value={v.maxPointsPerTx}
                onChange={(e) => update('maxPointsPerTx', Number(e.target.value) || 0)}
                className="w-32 tabular-nums"
              />
              <span className="text-sm text-muted-foreground">{pLabel}</span>
            </div>
          </FormField>

          <FormField
            label="Daily points cap (per member)"
            htmlFor="daily-cap"
            optional
            helper="Maximum points a member can earn per day from this rule. Leave at 0 for no limit."
          >
            <div className="flex items-center gap-2">
              <Input
                id="daily-cap"
                type="number"
                min="0"
                value={v.dailyCap}
                onChange={(e) => update('dailyCap', Number(e.target.value) || 0)}
                className="w-32 tabular-nums"
              />
              <span className="text-sm text-muted-foreground">{pLabel}</span>
            </div>
          </FormField>
        </FormSection>

        {/* Step 5: Schedule (collapsed by default) */}
        <section className="space-y-4">
          <button
            type="button"
            onClick={() => setScheduleOpen((o) => !o)}
            className="flex items-center gap-2 text-base font-semibold"
          >
            {scheduleOpen ? (
              <ChevronDown className="size-4" />
            ) : (
              <ChevronRight className="size-4" />
            )}
            Schedule & priority
            <span className="text-xs font-normal text-muted-foreground">(optional)</span>
          </button>

          {scheduleOpen && (
            <div className="space-y-4 pl-6">
              <FormField
                label="Priority"
                htmlFor="priority"
                helper="When multiple rules match, higher priority runs first."
              >
                <Input
                  id="priority"
                  type="number"
                  min="0"
                  value={v.priority}
                  onChange={(e) => update('priority', Number(e.target.value) || 0)}
                  className="w-32 tabular-nums"
                />
              </FormField>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <FormField
                  label="Active from"
                  htmlFor="starts-at"
                  optional
                  helper="Leave blank to activate immediately."
                >
                  <Input
                    id="starts-at"
                    type="datetime-local"
                    value={v.startsAt}
                    onChange={(e) => update('startsAt', e.target.value)}
                  />
                </FormField>
                <FormField
                  label="Active until"
                  htmlFor="ends-at"
                  optional
                  helper="Leave blank for no expiry."
                  error={errors.endsAt}
                >
                  <Input
                    id="ends-at"
                    type="datetime-local"
                    value={v.endsAt}
                    onChange={(e) => update('endsAt', e.target.value)}
                    aria-invalid={!!errors.endsAt}
                  />
                </FormField>
              </div>
            </div>
          )}
        </section>

        <FormActions>
          <Button type="button" variant="ghost" onClick={onCancel}>
            Cancel
          </Button>
          <Button type="submit">{submitLabel}</Button>
        </FormActions>
      </div>

      {/* Live preview panel (right on desktop, bottom on mobile) */}
      <div className={cn('lg:block')}>
        <RulePreview values={previewValues} />
      </div>
    </form>
  )
}
