import { useState } from 'react'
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
import { CalloutInfo } from '@/components/prototype/forms/LivePreview'

export interface ProgramFormValues {
  name: string
  type: string
  description: string
  pointsLabel: string
  currencySymbol: string
  startDate: string
  endDate: string
}

export const PROGRAM_TYPES = [
  { value: 'Loyalty', description: 'Standard points-per-purchase program' },
  { value: 'Cashback', description: 'Earn a percentage back as points' },
  { value: 'Referral', description: 'Reward members for bringing friends' },
  { value: 'Campaign', description: 'Short-term promotional program' },
  { value: 'Hybrid', description: 'Combination of multiple models' },
] as const

interface ProgramFormProps {
  defaultValues?: Partial<ProgramFormValues>
  submitLabel: string
  secondaryAction?: {
    label: string
    onClick: (values: ProgramFormValues) => void
  }
  onSubmit: (values: ProgramFormValues) => void
  onCancel: () => void
  isEdit?: boolean
}

export function ProgramForm({
  defaultValues,
  submitLabel,
  secondaryAction,
  onSubmit,
  onCancel,
  isEdit = false,
}: ProgramFormProps) {
  const [values, setValues] = useState<ProgramFormValues>({
    name: defaultValues?.name ?? '',
    type: defaultValues?.type ?? '',
    description: defaultValues?.description ?? '',
    pointsLabel: defaultValues?.pointsLabel ?? 'Points',
    currencySymbol: defaultValues?.currencySymbol ?? '',
    startDate: defaultValues?.startDate ?? '',
    endDate: defaultValues?.endDate ?? '',
  })
  const [errors, setErrors] = useState<Partial<Record<keyof ProgramFormValues, string>>>({})

  function update<K extends keyof ProgramFormValues>(key: K, val: ProgramFormValues[K]) {
    setValues((v) => ({ ...v, [key]: val }))
    if (errors[key]) setErrors((e) => ({ ...e, [key]: undefined }))
  }

  function validate(): boolean {
    const next: Partial<Record<keyof ProgramFormValues, string>> = {}
    if (!values.name.trim()) next.name = 'Program name is required'
    else if (values.name.trim().length < 2)
      next.name = 'Program name must be at least 2 characters'
    if (!values.type) next.type = 'Please select a program type'
    if (values.startDate && values.endDate && values.endDate < values.startDate) {
      next.endDate = 'End date must be after the start date'
    }
    if (values.endDate && new Date(values.endDate) < new Date(new Date().toDateString())) {
      next.endDate = 'End date is in the past'
    }
    setErrors(next)
    return Object.keys(next).length === 0
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!validate()) return
    onSubmit(values)
  }

  function handleSecondary() {
    if (!validate() || !secondaryAction) return
    secondaryAction.onClick(values)
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      <FormSection title="Program basics">
        <FormField
          label="Program name"
          htmlFor="name"
          required
          helper="Internal name for your program. Not shown to end users."
          error={errors.name}
        >
          <Input
            id="name"
            value={values.name}
            onChange={(e) => update('name', e.target.value)}
            placeholder="e.g. Star Rewards"
            aria-invalid={!!errors.name}
          />
        </FormField>

        <FormField
          label="Program type"
          htmlFor="type"
          required
          helper="Determines the default earning model. You can customize rules after creation."
          error={errors.type}
        >
          <Select value={values.type} onValueChange={(v) => update('type', v)}>
            <SelectTrigger id="type" aria-invalid={!!errors.type}>
              <SelectValue placeholder="Choose a program type" />
            </SelectTrigger>
            <SelectContent>
              {PROGRAM_TYPES.map((t) => (
                <SelectItem key={t.value} value={t.value}>
                  <div className="flex flex-col">
                    <span>{t.value}</span>
                    <span className="text-xs text-muted-foreground">{t.description}</span>
                  </div>
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </FormField>

        <FormField label="Description" htmlFor="description" optional>
          <Textarea
            id="description"
            rows={3}
            value={values.description}
            onChange={(e) => update('description', e.target.value)}
            placeholder="Describe what this program rewards and who it's for"
          />
        </FormField>
      </FormSection>

      <FormSection
        title="Points currency"
        description="Brand your loyalty currency. Members will see this label in the app."
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <FormField
            label="Currency name"
            htmlFor="pointsLabel"
            optional
            helper="Defaults to 'Points' if left blank."
          >
            <Input
              id="pointsLabel"
              value={values.pointsLabel}
              onChange={(e) => update('pointsLabel', e.target.value)}
              placeholder="e.g. Stars, Miles, Coins"
            />
          </FormField>
          <FormField
            label="Symbol"
            htmlFor="currencySymbol"
            optional
            helper="Shown in compact displays (e.g. ★ 1,200)."
          >
            <Input
              id="currencySymbol"
              maxLength={3}
              value={values.currencySymbol}
              onChange={(e) => update('currencySymbol', e.target.value)}
              placeholder="e.g. ★, ✈, ●"
            />
          </FormField>
        </div>
      </FormSection>

      <FormSection
        title="Schedule"
        description="When should this program run? Leave blank for no bounds."
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <FormField
            label="Start date"
            htmlFor="startDate"
            optional
            helper="Leave blank to start immediately upon activation."
          >
            <Input
              id="startDate"
              type="date"
              value={values.startDate}
              onChange={(e) => update('startDate', e.target.value)}
            />
          </FormField>
          <FormField
            label="End date"
            htmlFor="endDate"
            optional
            helper="Leave blank for an ongoing program. Expired programs stop earning automatically."
            error={errors.endDate}
          >
            <Input
              id="endDate"
              type="date"
              value={values.endDate}
              onChange={(e) => update('endDate', e.target.value)}
              aria-invalid={!!errors.endDate}
            />
          </FormField>
        </div>
      </FormSection>

      {!isEdit && (
        <CalloutInfo>
          New programs are created as <strong>Draft</strong>. Use <em>Create &amp; Activate</em> to
          launch immediately, or save as draft and activate later from the program detail page.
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
