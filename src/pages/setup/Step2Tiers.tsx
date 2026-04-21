import { useNavigate } from 'react-router-dom'
import { WizardLayout } from './WizardLayout'
import { useWizard } from './wizardState'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { cn } from '@/lib/utils'
import { Check } from 'lucide-react'
import { formatPoints } from '@/lib/format'

const TIER_OPTIONS = [
  { count: 0 as const, label: 'Skip', description: 'No tiers — all members treated equally' },
  { count: 2 as const, label: '2 tiers', description: 'Silver · Gold' },
  { count: 3 as const, label: '3 tiers', description: 'Silver · Gold · Platinum', recommended: true },
  { count: 4 as const, label: '4 tiers', description: 'Bronze · Silver · Gold · Platinum' },
]

export function Step2Tiers() {
  const navigate = useNavigate()
  const tierCount = useWizard((s) => s.tierCount)
  const tiers = useWizard((s) => s.tiers)
  const setTierCount = useWizard((s) => s.setTierCount)
  const updateTier = useWizard((s) => s.updateTier)
  const pointsLabel = useWizard((s) => s.pointsLabel) || 'Points'

  return (
    <WizardLayout
      step={2}
      totalSteps={4}
      title="Choose your tier structure"
      subtitle="Tiers segment your members based on how engaged they are. Higher tiers earn at better rates."
      canContinue={true}
      onContinue={() => navigate('/setup/rules')}
      onBack={() => navigate('/setup')}
    >
      <div className="space-y-6">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          {TIER_OPTIONS.map((opt) => {
            const isSelected = tierCount === opt.count
            return (
              <button
                key={opt.count}
                type="button"
                onClick={() => setTierCount(opt.count)}
                className={cn(
                  'relative text-left rounded-lg border px-3 py-3 transition-all cursor-pointer',
                  isSelected
                    ? 'border-foreground bg-surface-muted ring-1 ring-foreground'
                    : 'border-border hover:border-border-strong hover:bg-surface-muted/50'
                )}
              >
                {opt.recommended && (
                  <span className="absolute -top-2 left-3 bg-foreground text-background text-[9px] font-medium px-1.5 py-0.5 rounded tracking-widest uppercase">
                    Recommended
                  </span>
                )}
                {isSelected && (
                  <Check className="absolute top-2 right-2 size-3.5 text-foreground" />
                )}
                <p className="text-sm font-medium">{opt.label}</p>
                <p className="text-xs text-muted-foreground mt-0.5">{opt.description}</p>
              </button>
            )
          })}
        </div>

        {tierCount > 0 && tiers.length > 0 && (
          <div className="space-y-3 pt-2">
            <div className="flex items-center justify-between">
              <Label className="text-sm">Customize your tiers</Label>
              <p className="text-xs text-muted-foreground">
                Based on lifetime {pointsLabel.toLowerCase()} earned
              </p>
            </div>

            <div className="space-y-2">
              {tiers.map((tier, i) => (
                <div
                  key={i}
                  className="rounded-lg border border-border bg-card p-3 flex items-center gap-3"
                >
                  <div
                    className="size-8 rounded-md shrink-0 border border-border"
                    style={{ background: tier.color }}
                  />
                  <div className="flex-1 min-w-0 grid grid-cols-12 gap-2 items-center">
                    <div className="col-span-4">
                      <Input
                        value={tier.name}
                        onChange={(e) => updateTier(i, { name: e.target.value })}
                        className="h-8 text-sm"
                      />
                    </div>
                    <div className="col-span-3">
                      <div className="relative">
                        <Input
                          type="number"
                          value={tier.minPoints}
                          onChange={(e) =>
                            updateTier(i, { minPoints: Number(e.target.value) || 0 })
                          }
                          className="h-8 text-sm pl-8 tabular-nums"
                        />
                        <span className="absolute left-2 top-1/2 -translate-y-1/2 text-[10px] text-muted-foreground font-medium">
                          MIN
                        </span>
                      </div>
                    </div>
                    <div className="col-span-3">
                      <div className="relative">
                        <Input
                          type="number"
                          value={tier.maxPoints >= 999999 ? 999999 : tier.maxPoints}
                          onChange={(e) =>
                            updateTier(i, { maxPoints: Number(e.target.value) || 0 })
                          }
                          className="h-8 text-sm pl-8 tabular-nums"
                          placeholder="∞"
                        />
                        <span className="absolute left-2 top-1/2 -translate-y-1/2 text-[10px] text-muted-foreground font-medium">
                          MAX
                        </span>
                      </div>
                    </div>
                    <div className="col-span-2">
                      <div className="relative">
                        <Input
                          type="number"
                          step="0.1"
                          min="1"
                          max="5"
                          value={tier.multiplier}
                          onChange={(e) =>
                            updateTier(i, { multiplier: Number(e.target.value) || 1 })
                          }
                          className="h-8 text-sm pr-6 tabular-nums"
                        />
                        <span className="absolute right-2 top-1/2 -translate-y-1/2 text-[10px] text-muted-foreground font-medium">
                          ×
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Visual tier map */}
            <div className="rounded-lg border border-dashed border-border bg-surface-muted p-4">
              <p className="text-xs font-medium text-muted-foreground mb-3">Tier map preview</p>
              <div className="flex items-stretch gap-1 h-8">
                {tiers.map((tier, i) => {
                  const total = tiers[tiers.length - 1].maxPoints >= 999999 ? 20000 : tiers[tiers.length - 1].maxPoints
                  const width = Math.max(
                    10,
                    ((tier.maxPoints >= 999999 ? total : tier.maxPoints) - tier.minPoints) / total * 100
                  )
                  return (
                    <div
                      key={i}
                      className="rounded flex items-center justify-center px-2 text-[10px] font-medium"
                      style={{
                        width: `${width}%`,
                        background: tier.color + '40',
                        border: `1px solid ${tier.color}80`,
                      }}
                    >
                      <span className="truncate">{tier.name}</span>
                    </div>
                  )
                })}
              </div>
              <div className="flex items-center justify-between mt-1.5 text-[10px] text-muted-foreground tabular-nums">
                <span>0</span>
                <span>
                  {tiers[tiers.length - 1].maxPoints >= 999999
                    ? '∞'
                    : formatPoints(tiers[tiers.length - 1].maxPoints)}{' '}
                  {pointsLabel.toLowerCase()}
                </span>
              </div>
            </div>
          </div>
        )}
      </div>
    </WizardLayout>
  )
}
