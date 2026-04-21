import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Plus, Trash2, Gift, Sparkles } from 'lucide-react'
import { WizardLayout } from './WizardLayout'
import { useWizard, type RewardDraft } from './wizardState'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Button } from '@/components/ui/button'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { useEntities, type EarningRule } from '@/stores/entity-store'
import { toast } from 'sonner'
import { formatPoints } from '@/lib/format'
import type { ProgramRecord, TierRecord, RewardRecord } from '@/fixtures'

const SAMPLE_REWARDS: Omit<RewardDraft, 'id'>[] = [
  { name: 'Free Coffee Voucher', pointsCost: 200, type: 'Voucher', stock: 50 },
  { name: '10% Off Next Purchase', pointsCost: 500, type: 'Voucher', stock: 100 },
  { name: 'Free Delivery', pointsCost: 150, type: 'Voucher', stock: null },
]

function randomId(prefix: string) {
  return `${prefix}-${Math.random().toString(36).slice(2, 10)}`
}

export function Step4Rewards() {
  const navigate = useNavigate()
  const wizardState = useWizard()
  const bulkCreate = useEntities((s) => s.bulkCreate)
  const resetWizard = useWizard((s) => s.reset)

  const [addOpen, setAddOpen] = useState(false)
  const [draft, setDraft] = useState<RewardDraft>({
    id: '',
    name: '',
    pointsCost: 100,
    type: 'Voucher',
    stock: 50,
  })
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleAddReward = () => {
    if (!draft.name.trim()) {
      toast.error('Reward name is required')
      return
    }
    wizardState.addReward({ ...draft, id: randomId('rwd') })
    setDraft({ id: '', name: '', pointsCost: 100, type: 'Voucher', stock: 50 })
    setAddOpen(false)
  }

  const handleAddSample = (sample: Omit<RewardDraft, 'id'>) => {
    wizardState.addReward({ ...sample, id: randomId('rwd') })
    toast.success(`Added "${sample.name}"`)
  }

  const handleLaunch = async () => {
    setIsSubmitting(true)
    await new Promise((r) => setTimeout(r, 800))

    // Build entities from wizard state
    const programId = `prog-${Math.random().toString(36).slice(2, 10)}`
    const now = new Date().toISOString()

    const program: ProgramRecord = {
      id: programId,
      name: wizardState.programName,
      type: wizardState.programType.charAt(0).toUpperCase() + wizardState.programType.slice(1),
      status: 'Active',
      createdAt: now,
    }

    const tiers: TierRecord[] = wizardState.tiers.map((t, i) => ({
      id: `tier-${programId}-${i}`,
      name: t.name,
      description: `${t.multiplier}× earning multiplier`,
      priority: i + 1,
      minPoints: t.minPoints,
      maxPoints: t.maxPoints,
      minLifetimeEarned: t.minPoints,
      status: 'Active',
      createdAt: now,
    }))

    const rules: EarningRule[] = Object.entries(wizardState.rules)
      .filter(([, v]) => v.enabled)
      .map(([key, v], i) => ({
        id: `rule-${programId}-${i}`,
        programId,
        name: key,
        type: key as EarningRule['type'],
        status: 'Active',
        priority: i + 1,
        config:
          key === 'purchase'
            ? {
                pointsPerUnit: v.pointsPerUnit ?? 1,
                unit: 'currency',
                multiplier: 1,
                minAmount: v.perAmount ?? 100,
                maxPointsPerTx: 0,
              }
            : key === 'daily_login'
              ? { bonusPoints: v.pointsPerLogin }
              : { bonusPoints: v.bonusPoints ?? 0 },
        createdAt: now,
      }))

    const rewards: RewardRecord[] = wizardState.rewards.map((r) => ({
      id: r.id,
      name: r.name,
      type: r.type,
      pointsCost: r.pointsCost,
      stock: r.stock,
      status: 'Published',
      createdAt: now,
    }))

    bulkCreate({ programs: [program], tiers, rewards, rules })

    toast.success(`"${wizardState.programName}" is live!`, {
      description: `${tiers.length} tiers · ${rules.length} rules · ${rewards.length} rewards created.`,
      duration: 5000,
    })

    // Reset wizard state for next time
    resetWizard()

    navigate('/dashboard')
  }

  const canLaunch = wizardState.rewards.length > 0

  return (
    <WizardLayout
      step={4}
      totalSteps={4}
      title="Add some rewards"
      subtitle="Give members something to redeem their points for. Add at least one to launch."
      canContinue={canLaunch}
      continueLabel={
        <>
          <Sparkles />
          Launch program
        </>
      }
      onContinue={handleLaunch}
      onBack={() => navigate('/setup/rules')}
      isSubmitting={isSubmitting}
    >
      <div className="space-y-6">
        {/* Current rewards list */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <Label>Your rewards ({wizardState.rewards.length})</Label>
            <Button size="sm" variant="outline" onClick={() => setAddOpen(true)}>
              <Plus />
              Add reward
            </Button>
          </div>

          {wizardState.rewards.length === 0 ? (
            <div className="rounded-lg border border-dashed border-border bg-surface-muted p-6 text-center">
              <div className="inline-flex items-center justify-center size-10 rounded-full bg-muted mb-3">
                <Gift className="size-4 text-muted-foreground" />
              </div>
              <p className="text-sm font-medium">No rewards yet</p>
              <p className="text-xs text-muted-foreground mt-1">
                Add your first reward below or start from a template.
              </p>
            </div>
          ) : (
            <div className="space-y-2">
              {wizardState.rewards.map((r) => (
                <div
                  key={r.id}
                  className="flex items-center gap-3 rounded-lg border border-border bg-card p-3"
                >
                  <div className="size-8 rounded-md bg-muted flex items-center justify-center shrink-0">
                    <Gift className="size-4" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium truncate">{r.name}</p>
                    <p className="text-xs text-muted-foreground">
                      {formatPoints(r.pointsCost)} pts · {r.type} ·{' '}
                      {r.stock === null ? 'Unlimited' : `${formatPoints(r.stock)} in stock`}
                    </p>
                  </div>
                  <Button
                    variant="ghost"
                    size="icon-sm"
                    onClick={() => wizardState.removeReward(r.id)}
                  >
                    <Trash2 />
                  </Button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Sample templates */}
        {wizardState.rewards.length < 3 && (
          <div>
            <p className="text-xs font-medium text-muted-foreground mb-2 tracking-wide uppercase">
              Or start from a template
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              {SAMPLE_REWARDS.map((s) => (
                <button
                  key={s.name}
                  type="button"
                  onClick={() => handleAddSample(s)}
                  className="text-left rounded-lg border border-border bg-card p-3 hover:bg-surface-muted/50 transition-colors"
                >
                  <p className="text-sm font-medium truncate">{s.name}</p>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    {formatPoints(s.pointsCost)} pts · {s.type}
                  </p>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Add reward dialog */}
      <Dialog open={addOpen} onOpenChange={setAddOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Add reward</DialogTitle>
            <DialogDescription>
              Quick reward setup. You can customize further after launch.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-2">
            <div className="space-y-2">
              <Label htmlFor="rwd-name">Reward name</Label>
              <Input
                id="rwd-name"
                value={draft.name}
                onChange={(e) => setDraft({ ...draft, name: e.target.value })}
                placeholder="e.g. Free Coffee Voucher"
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-2">
                <Label htmlFor="rwd-cost">Points cost</Label>
                <Input
                  id="rwd-cost"
                  type="number"
                  min="1"
                  value={draft.pointsCost}
                  onChange={(e) => setDraft({ ...draft, pointsCost: Number(e.target.value) || 0 })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="rwd-stock">Stock</Label>
                <Input
                  id="rwd-stock"
                  type="number"
                  min="0"
                  value={draft.stock ?? 0}
                  onChange={(e) => setDraft({ ...draft, stock: Number(e.target.value) || 0 })}
                  placeholder="0 for unlimited"
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="rwd-type">Fulfillment</Label>
              <Select
                value={draft.type}
                onValueChange={(v) => setDraft({ ...draft, type: v as RewardDraft['type'] })}
              >
                <SelectTrigger id="rwd-type">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Voucher">Voucher (pre-generated codes)</SelectItem>
                  <SelectItem value="Generated Code">Auto-generated code</SelectItem>
                  <SelectItem value="Physical">Physical item</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setAddOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleAddReward}>Add reward</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </WizardLayout>
  )
}
