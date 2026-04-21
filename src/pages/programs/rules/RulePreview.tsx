import { Calculator, AlertTriangle } from 'lucide-react'
import { LivePreview, CalloutWarning } from '@/components/prototype/forms/LivePreview'
import { formatPoints } from '@/lib/format'
import type { RuleType } from '@/stores/entity-store'

export interface PreviewValues {
  type: RuleType
  pointsPerUnit: number
  unit: 'currency' | 'item'
  multiplier: number
  minAmount: number
  maxPointsPerTx: number
  bonusPoints: number
  pointsPerLogin: number
  referrerPoints: number
  referredPoints: number
  eventName: string
  pointsLabel: string
  currencySymbol: string
}

// Calculate earned points for a given purchase value
function calcPurchase(v: PreviewValues, amount: number): number {
  if (amount < v.minAmount) return 0
  const base = v.unit === 'currency' ? amount * v.pointsPerUnit : v.pointsPerUnit
  const withMultiplier = base * v.multiplier
  if (v.maxPointsPerTx > 0) return Math.min(Math.floor(withMultiplier), v.maxPointsPerTx)
  return Math.floor(withMultiplier)
}

export function RulePreview({ values }: { values: PreviewValues }) {
  const symbol = values.currencySymbol || '৳'
  const label = (values.pointsLabel || 'Points').toLowerCase()

  // Purchase type preview
  if (values.type === 'purchase') {
    const testAmounts = [500, 1000, 5000, 10000]
    const examples = testAmounts.map((amount) => ({
      amount,
      points: calcPurchase(values, amount),
      capped:
        values.maxPointsPerTx > 0 &&
        calcPurchase(values, amount) === values.maxPointsPerTx &&
        values.unit === 'currency' &&
        amount * values.pointsPerUnit * values.multiplier > values.maxPointsPerTx,
    }))
    const allCapped = examples.every((e) => e.capped) && values.maxPointsPerTx > 0
    const multiplierWarn = values.multiplier > 10

    const formula =
      values.unit === 'currency'
        ? `Points = (Amount × ${values.pointsPerUnit})${values.multiplier !== 1 ? ` × ${values.multiplier}` : ''}${values.maxPointsPerTx > 0 ? ` (max: ${formatPoints(values.maxPointsPerTx)})` : ''}`
        : `Points = (Items × ${values.pointsPerUnit})${values.multiplier !== 1 ? ` × ${values.multiplier}` : ''}${values.maxPointsPerTx > 0 ? ` (max: ${formatPoints(values.maxPointsPerTx)})` : ''}`

    return (
      <LivePreview>
        <div>
          <div className="flex items-center gap-2 mb-2">
            <Calculator className="size-3.5 text-muted-foreground" />
            <p className="text-xs font-medium">Formula</p>
          </div>
          <p className="text-sm font-mono bg-muted rounded-md px-2.5 py-1.5">{formula}</p>
          {values.minAmount > 0 && (
            <p className="text-xs text-muted-foreground mt-2">
              Minimum purchase: {symbol}
              {formatPoints(values.minAmount)}
            </p>
          )}
        </div>

        <div>
          <p className="text-xs font-medium mb-2">Example calculations</p>
          <div className="space-y-1.5">
            {examples.map((e) => (
              <div
                key={e.amount}
                className="flex items-center justify-between text-sm bg-muted/40 rounded-md px-2.5 py-1.5"
              >
                <span className="text-muted-foreground tabular-nums">
                  {symbol}
                  {formatPoints(e.amount)}{values.unit === 'item' ? ' items' : ' spent'}
                </span>
                <span className="font-mono tabular-nums font-medium">
                  → {formatPoints(e.points)} {label}
                  {e.capped && <span className="text-[10px] text-warning ml-1">(capped)</span>}
                </span>
              </div>
            ))}
          </div>
        </div>

        {allCapped && (
          <CalloutWarning>
            <div className="flex items-start gap-2">
              <AlertTriangle className="size-3.5 shrink-0 mt-0.5" />
              <div>
                <p className="font-medium">All examples hit the cap</p>
                <p className="mt-0.5">
                  Members may be earning less than you intend. Consider raising the cap or lowering
                  the earn rate.
                </p>
              </div>
            </div>
          </CalloutWarning>
        )}

        {multiplierWarn && (
          <CalloutWarning>
            <div className="flex items-start gap-2">
              <AlertTriangle className="size-3.5 shrink-0 mt-0.5" />
              <div>
                <p className="font-medium">Unusually high multiplier ({values.multiplier}×)</p>
                <p className="mt-0.5">
                  Did you mean {(values.multiplier / 100).toFixed(2)}× or {values.multiplier}.0×?
                </p>
              </div>
            </div>
          </CalloutWarning>
        )}
      </LivePreview>
    )
  }

  // Daily login preview
  if (values.type === 'daily_login') {
    return (
      <LivePreview>
        <div>
          <p className="text-xs font-medium mb-2">How it works</p>
          <p className="text-sm">
            Members earn <strong>{formatPoints(values.pointsPerLogin)} {label}</strong> each day
            they log in.
          </p>
        </div>
        <div>
          <p className="text-xs font-medium mb-2">Monthly potential</p>
          <div className="space-y-1.5 text-sm">
            <div className="flex justify-between bg-muted/40 rounded-md px-2.5 py-1.5">
              <span className="text-muted-foreground">7-day streak</span>
              <span className="font-mono tabular-nums font-medium">
                {formatPoints(values.pointsPerLogin * 7)} {label}
              </span>
            </div>
            <div className="flex justify-between bg-muted/40 rounded-md px-2.5 py-1.5">
              <span className="text-muted-foreground">30-day streak</span>
              <span className="font-mono tabular-nums font-medium">
                {formatPoints(values.pointsPerLogin * 30)} {label}
              </span>
            </div>
          </div>
        </div>
      </LivePreview>
    )
  }

  // Referral preview
  if (values.type === 'referral') {
    return (
      <LivePreview>
        <div>
          <p className="text-xs font-medium mb-2">How it works</p>
          <p className="text-sm">
            When a member refers a friend who completes their first action:
          </p>
          <ul className="mt-2 space-y-1.5 text-sm">
            <li className="flex justify-between bg-muted/40 rounded-md px-2.5 py-1.5">
              <span className="text-muted-foreground">Referrer gets</span>
              <span className="font-mono tabular-nums font-medium">
                {formatPoints(values.referrerPoints)} {label}
              </span>
            </li>
            <li className="flex justify-between bg-muted/40 rounded-md px-2.5 py-1.5">
              <span className="text-muted-foreground">New member gets</span>
              <span className="font-mono tabular-nums font-medium">
                {formatPoints(values.referredPoints)} {label}
              </span>
            </li>
          </ul>
        </div>
      </LivePreview>
    )
  }

  // Custom Event preview
  if (values.type === 'custom_event') {
    return (
      <LivePreview>
        <div>
          <p className="text-xs font-medium mb-2">Trigger</p>
          {values.eventName ? (
            <>
              <p className="text-sm mb-2">
                When your app sends this event via API:
              </p>
              <code className="block bg-muted rounded-md px-2.5 py-1.5 text-xs font-mono">
                {values.eventName}
              </code>
            </>
          ) : (
            <p className="text-xs text-muted-foreground">
              Enter an event identifier to preview the trigger.
            </p>
          )}
        </div>
        <div>
          <p className="text-xs font-medium mb-2">Reward</p>
          <p className="text-sm font-mono tabular-nums">
            {formatPoints(values.bonusPoints)} {label} per event
          </p>
        </div>
      </LivePreview>
    )
  }

  // Signup / Birthday / First Purchase — one-time bonus
  return (
    <LivePreview>
      <div>
        <p className="text-xs font-medium mb-2">One-time bonus</p>
        <p className="text-sm">
          Members receive{' '}
          <strong>
            {formatPoints(values.bonusPoints)} {label}
          </strong>{' '}
          {values.type === 'signup_bonus' && 'when they sign up'}
          {values.type === 'birthday' && 'during their birthday month'}
          {values.type === 'first_purchase' && 'on their first purchase'}
          {values.type === 'first_purchase' && values.minAmount > 0 && (
            <>
              {' '}
              of at least {symbol}
              {formatPoints(values.minAmount)}
            </>
          )}
          .
        </p>
      </div>
    </LivePreview>
  )
}
