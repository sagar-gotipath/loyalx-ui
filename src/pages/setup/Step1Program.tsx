import { useNavigate } from 'react-router-dom'
import { WizardLayout } from './WizardLayout'
import { useWizard, PROGRAM_TYPE_OPTIONS, type ProgramType } from './wizardState'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { cn } from '@/lib/utils'
import { Check } from 'lucide-react'

export function Step1Program() {
  const navigate = useNavigate()
  const programName = useWizard((s) => s.programName)
  const programType = useWizard((s) => s.programType)
  const pointsLabel = useWizard((s) => s.pointsLabel)
  const description = useWizard((s) => s.description)
  const setField = useWizard((s) => s.setProgramField)

  const canContinue = programName.trim().length > 1 && programType !== ''

  return (
    <WizardLayout
      step={1}
      totalSteps={4}
      title="Let's set up your program"
      subtitle="Start with the basics. You can change anything later."
      canContinue={canContinue}
      onContinue={() => navigate('/setup/tiers')}
    >
      <div className="space-y-8">
        <div className="space-y-2">
          <Label htmlFor="programName">Program name</Label>
          <Input
            id="programName"
            value={programName}
            onChange={(e) => setField('programName', e.target.value)}
            placeholder="e.g. Star Rewards"
            autoFocus
          />
          <p className="text-xs text-muted-foreground">
            Internal name for your program. Not shown to end users.
          </p>
        </div>

        <div className="space-y-3">
          <Label>Program type</Label>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {PROGRAM_TYPE_OPTIONS.map((opt) => {
              const isSelected = programType === opt.value
              return (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => setField('programType', opt.value as ProgramType)}
                  className={cn(
                    'relative text-left rounded-lg border px-4 py-3 transition-all cursor-pointer',
                    isSelected
                      ? 'border-foreground bg-surface-muted ring-1 ring-foreground'
                      : 'border-border hover:border-border-strong hover:bg-surface-muted/50'
                  )}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <p className="text-sm font-medium">{opt.label}</p>
                      <p className="text-xs text-muted-foreground mt-0.5">{opt.description}</p>
                    </div>
                    {isSelected && <Check className="size-4 shrink-0 mt-0.5" />}
                  </div>
                </button>
              )
            })}
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="pointsLabel">Points currency name</Label>
          <Input
            id="pointsLabel"
            value={pointsLabel}
            onChange={(e) => setField('pointsLabel', e.target.value)}
            placeholder="e.g. Stars, Miles, Coins"
          />
          <p className="text-xs text-muted-foreground">
            What your customers will see. Defaults to "Points" if left blank.
          </p>
        </div>

        <div className="space-y-2">
          <Label htmlFor="description">
            Description <span className="text-muted-foreground font-normal">(optional)</span>
          </Label>
          <Textarea
            id="description"
            rows={3}
            value={description}
            onChange={(e) => setField('description', e.target.value)}
            placeholder="Describe what this program rewards and who it's for"
          />
        </div>
      </div>
    </WizardLayout>
  )
}
