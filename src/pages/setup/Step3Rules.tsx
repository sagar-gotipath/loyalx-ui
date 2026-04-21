import { useNavigate } from 'react-router-dom'
import { ShoppingCart, UserPlus, CalendarCheck, Users, Cake, Package } from 'lucide-react'
import { WizardLayout } from './WizardLayout'
import { useWizard } from './wizardState'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Checkbox } from '@/components/ui/checkbox'
import { cn } from '@/lib/utils'
import { formatPoints } from '@/lib/format'

const RULE_DEFS = [
  {
    key: 'purchase' as const,
    icon: ShoppingCart,
    label: 'Purchase',
    description: 'Earn points on every purchase',
  },
  {
    key: 'signup_bonus' as const,
    icon: UserPlus,
    label: 'Signup Bonus',
    description: 'One-time reward for joining',
  },
  {
    key: 'daily_login' as const,
    icon: CalendarCheck,
    label: 'Daily Login',
    description: 'Reward daily engagement',
  },
  {
    key: 'referral' as const,
    icon: Users,
    label: 'Referral',
    description: 'Reward both referrer and friend',
  },
  {
    key: 'birthday' as const,
    icon: Cake,
    label: 'Birthday',
    description: 'Bonus during birthday month',
  },
  {
    key: 'first_purchase' as const,
    icon: Package,
    label: 'First Purchase',
    description: 'One-time bonus for first order',
  },
]

export function Step3Rules() {
  const navigate = useNavigate()
  const rules = useWizard((s) => s.rules)
  const setRule = useWizard((s) => s.setRule)
  const pointsLabel = useWizard((s) => s.pointsLabel) || 'Points'

  const enabledCount = Object.values(rules).filter((r) => r.enabled).length

  // Sample earning calculation preview
  const examplePreview = rules.purchase.enabled
    ? `A ৳5,000 purchase = ${formatPoints(
        Math.floor((5000 / (rules.purchase.perAmount || 100)) * (rules.purchase.pointsPerUnit || 1))
      )} ${pointsLabel.toLowerCase()}`
    : null

  return (
    <WizardLayout
      step={3}
      totalSteps={4}
      title="How do members earn?"
      subtitle="Pick the actions that earn points. You can fine-tune these later."
      canContinue={enabledCount > 0}
      onContinue={() => navigate('/setup/rewards')}
      onBack={() => navigate('/setup/tiers')}
    >
      <div className="space-y-3">
        {RULE_DEFS.map((def) => {
          const rule = rules[def.key]
          const Icon = def.icon
          return (
            <div
              key={def.key}
              className={cn(
                'rounded-lg border transition-all',
                rule.enabled ? 'border-foreground/40 bg-card' : 'border-border bg-card'
              )}
            >
              <label
                htmlFor={`rule-${def.key}`}
                className="flex items-start gap-3 p-4 cursor-pointer"
              >
                <Checkbox
                  id={`rule-${def.key}`}
                  checked={rule.enabled}
                  onCheckedChange={(v) => setRule(def.key, { enabled: !!v })}
                  className="mt-0.5"
                />
                <div className="size-8 rounded-md bg-muted flex items-center justify-center shrink-0">
                  <Icon className="size-4" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium">{def.label}</p>
                  <p className="text-xs text-muted-foreground mt-0.5">{def.description}</p>
                </div>
              </label>

              {/* Conditional config when enabled */}
              {rule.enabled && (
                <div className="border-t border-border px-4 py-3 bg-surface-muted/40 rounded-b-lg">
                  {def.key === 'purchase' && (
                    <div className="flex items-center gap-2 text-sm flex-wrap">
                      <Label htmlFor={`pu-${def.key}`} className="shrink-0">
                        Earn
                      </Label>
                      <div className="relative inline-block">
                        <Input
                          id={`pu-${def.key}`}
                          type="number"
                          min="1"
                          value={rule.pointsPerUnit ?? 1}
                          onChange={(e) =>
                            setRule(def.key, { pointsPerUnit: Number(e.target.value) || 1 })
                          }
                          className="h-8 w-20 tabular-nums"
                        />
                      </div>
                      <span className="text-muted-foreground">{pointsLabel.toLowerCase()} per</span>
                      <div className="relative inline-block">
                        <Input
                          type="number"
                          min="1"
                          value={rule.perAmount ?? 100}
                          onChange={(e) =>
                            setRule(def.key, { perAmount: Number(e.target.value) || 1 })
                          }
                          className="h-8 w-24 tabular-nums pl-6"
                        />
                        <span className="absolute left-2 top-1/2 -translate-y-1/2 text-xs text-muted-foreground">
                          ৳
                        </span>
                      </div>
                      <span className="text-muted-foreground">spent</span>
                    </div>
                  )}

                  {(def.key === 'signup_bonus' ||
                    def.key === 'birthday' ||
                    def.key === 'first_purchase') && (
                    <div className="flex items-center gap-2 text-sm">
                      <Label htmlFor={`bp-${def.key}`}>Award</Label>
                      <Input
                        id={`bp-${def.key}`}
                        type="number"
                        min="0"
                        value={rule.bonusPoints ?? 0}
                        onChange={(e) =>
                          setRule(def.key, { bonusPoints: Number(e.target.value) || 0 })
                        }
                        className="h-8 w-24 tabular-nums"
                      />
                      <span className="text-muted-foreground">{pointsLabel.toLowerCase()}</span>
                    </div>
                  )}

                  {def.key === 'daily_login' && (
                    <div className="flex items-center gap-2 text-sm">
                      <Label htmlFor={`dl-${def.key}`}>Award</Label>
                      <Input
                        id={`dl-${def.key}`}
                        type="number"
                        min="0"
                        value={rule.pointsPerLogin ?? 10}
                        onChange={(e) =>
                          setRule(def.key, { pointsPerLogin: Number(e.target.value) || 0 })
                        }
                        className="h-8 w-24 tabular-nums"
                      />
                      <span className="text-muted-foreground">{pointsLabel.toLowerCase()} per day</span>
                    </div>
                  )}

                  {def.key === 'referral' && (
                    <div className="flex items-center gap-2 text-sm flex-wrap">
                      <Label>Referrer gets</Label>
                      <Input
                        type="number"
                        min="0"
                        value={rule.referrerPoints ?? 500}
                        onChange={(e) =>
                          setRule(def.key, { referrerPoints: Number(e.target.value) || 0 })
                        }
                        className="h-8 w-24 tabular-nums"
                      />
                      <span className="text-muted-foreground">·</span>
                      <Label>New member gets</Label>
                      <Input
                        type="number"
                        min="0"
                        value={rule.referredPoints ?? 250}
                        onChange={(e) =>
                          setRule(def.key, { referredPoints: Number(e.target.value) || 0 })
                        }
                        className="h-8 w-24 tabular-nums"
                      />
                    </div>
                  )}
                </div>
              )}
            </div>
          )
        })}

        {examplePreview && (
          <div className="rounded-lg border border-dashed border-border bg-surface-muted p-3">
            <p className="text-xs font-medium text-muted-foreground mb-1">Preview</p>
            <p className="text-sm font-mono">{examplePreview}</p>
          </div>
        )}
      </div>
    </WizardLayout>
  )
}
