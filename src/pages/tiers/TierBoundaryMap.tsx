import { AlertTriangle } from 'lucide-react'
import { formatPoints } from '@/lib/format'
import type { TierRecord } from '@/fixtures'

interface TierDraft {
  name: string
  color?: string
  minPoints: number
  maxPoints: number
  priority: number
}

interface TierBoundaryMapProps {
  tiers: TierRecord[]
  currentDraft?: TierDraft // the tier being created/edited
  currentId?: string // id of tier being edited (excluded from existing)
}

interface Issue {
  type: 'overlap' | 'gap' | 'priority-dup'
  message: string
}

function detectIssues(allTiers: TierDraft[]): Issue[] {
  const issues: Issue[] = []
  const sorted = [...allTiers].sort((a, b) => a.minPoints - b.minPoints)

  // Priority duplicates
  const priorityCount = new Map<number, number>()
  for (const t of allTiers) {
    priorityCount.set(t.priority, (priorityCount.get(t.priority) ?? 0) + 1)
  }
  for (const [prio, count] of priorityCount.entries()) {
    if (count > 1) {
      issues.push({
        type: 'priority-dup',
        message: `${count} tiers share priority ${prio}. Each tier should have a unique priority for clear evaluation order.`,
      })
    }
  }

  // Overlaps + gaps
  for (let i = 0; i < sorted.length - 1; i++) {
    const a = sorted[i]
    const b = sorted[i + 1]
    if (a.maxPoints >= b.minPoints) {
      issues.push({
        type: 'overlap',
        message: `${a.name} (${formatPoints(a.minPoints)}–${formatPoints(a.maxPoints)}) overlaps ${b.name} (${formatPoints(b.minPoints)}–${formatPoints(b.maxPoints)}) at ${formatPoints(b.minPoints)}.`,
      })
    } else if (b.minPoints - a.maxPoints > 1) {
      issues.push({
        type: 'gap',
        message: `Gap between ${a.name} (ends at ${formatPoints(a.maxPoints)}) and ${b.name} (starts at ${formatPoints(b.minPoints)}). Members in this range belong to no tier.`,
      })
    }
  }
  return issues
}

export function TierBoundaryMap({ tiers, currentDraft, currentId }: TierBoundaryMapProps) {
  // Build the full tier list for visualization
  const existingOthers = tiers.filter((t) => t.id !== currentId)
  const all: (TierDraft & { id?: string; isDraft?: boolean })[] = [
    ...existingOthers.map((t) => ({
      name: t.name,
      color: t.color ?? '#A3A3A3',
      minPoints: t.minPoints,
      maxPoints: t.maxPoints,
      priority: t.priority,
      id: t.id,
    })),
  ]
  if (currentDraft) {
    all.push({ ...currentDraft, isDraft: true })
  }

  if (all.length === 0) {
    return null
  }

  const maxValue = Math.max(...all.map((t) => (t.maxPoints >= 999999 ? 20000 : t.maxPoints)))
  const issues = detectIssues(all)

  // Sort visually by priority for display consistency
  const sortedForDisplay = [...all].sort((a, b) => a.priority - b.priority)

  return (
    <div className="rounded-lg border border-border bg-surface-muted p-4 space-y-3">
      <div className="flex items-center justify-between">
        <p className="text-xs font-medium tracking-wide uppercase text-muted-foreground">
          Tier boundary map
        </p>
        {issues.length > 0 && (
          <span className="text-[10px] text-[var(--color-warning-700)] font-medium">
            {issues.length} {issues.length === 1 ? 'issue' : 'issues'}
          </span>
        )}
      </div>

      {/* Stacked bar visualization */}
      <div className="space-y-1.5">
        {sortedForDisplay.map((t, i) => {
          const width = Math.max(
            5,
            ((t.maxPoints >= 999999 ? maxValue : t.maxPoints) - t.minPoints) / maxValue * 100
          )
          const offset = (t.minPoints / maxValue) * 100
          return (
            <div key={t.id ?? `draft-${i}`} className="flex items-center gap-2">
              <div className="w-20 text-xs font-medium truncate flex items-center gap-1.5">
                <span
                  className="size-2.5 rounded-sm border border-border shrink-0"
                  style={{ background: t.color }}
                />
                {t.name}
                {t.isDraft && (
                  <span className="text-[9px] px-1 py-0.5 rounded bg-foreground text-background uppercase tracking-widest">
                    new
                  </span>
                )}
              </div>
              <div className="flex-1 h-6 relative bg-background/80 rounded border border-border">
                <div
                  className="absolute top-0 h-full rounded flex items-center justify-center px-1.5 text-[10px] font-medium tabular-nums overflow-hidden"
                  style={{
                    left: `${offset}%`,
                    width: `${width}%`,
                    background: (t.color ?? '#A3A3A3') + (t.isDraft ? '60' : '40'),
                    border: `1px solid ${t.color ?? '#A3A3A3'}`,
                  }}
                >
                  <span className="truncate" style={{ color: 'var(--color-foreground)' }}>
                    {formatPoints(t.minPoints)}
                    {t.maxPoints >= 999999 ? '+' : `–${formatPoints(t.maxPoints)}`}
                  </span>
                </div>
              </div>
            </div>
          )
        })}
      </div>

      {/* Scale */}
      <div className="flex items-center justify-between text-[10px] text-muted-foreground tabular-nums pt-1 pl-22">
        <span>0</span>
        <span>{formatPoints(Math.floor(maxValue / 4))}</span>
        <span>{formatPoints(Math.floor(maxValue / 2))}</span>
        <span>{formatPoints(Math.floor((maxValue / 4) * 3))}</span>
        <span>{formatPoints(maxValue)}+</span>
      </div>

      {/* Issues */}
      {issues.length > 0 && (
        <div className="space-y-1.5 pt-2 border-t border-border">
          {issues.map((issue, i) => (
            <div key={i} className="flex items-start gap-2 text-xs">
              <AlertTriangle className="size-3.5 text-[var(--color-warning-700)] shrink-0 mt-0.5" />
              <p className="text-[var(--color-warning-700)]">
                <span className="font-medium capitalize">{issue.type.replace('-', ' ')}:</span>{' '}
                {issue.message}
              </p>
            </div>
          ))}
        </div>
      )}

      {issues.length === 0 && all.length > 1 && (
        <div className="flex items-center gap-2 text-xs text-success pt-2 border-t border-border">
          <span className="inline-block size-1.5 rounded-full bg-success" />
          No overlaps or gaps detected.
        </div>
      )}
    </div>
  )
}
