import { Check } from 'lucide-react'
import { Input } from '@/components/ui/input'
import { cn } from '@/lib/utils'

export const TIER_COLOR_PRESETS = [
  { name: 'Bronze', value: '#CD7F32' },
  { name: 'Silver', value: '#C0C0C0' },
  { name: 'Gold', value: '#FFD700' },
  { name: 'Platinum', value: '#E5E4E2' },
  { name: 'Diamond', value: '#B9F2FF' },
  { name: 'Ruby', value: '#E0115F' },
  { name: 'Emerald', value: '#50C878' },
  { name: 'Sapphire', value: '#0F52BA' },
  { name: 'Slate', value: '#64748B' },
  { name: 'Graphite', value: '#404040' },
] as const

interface ColorPickerProps {
  value: string
  onChange: (hex: string) => void
}

export function ColorPicker({ value, onChange }: ColorPickerProps) {
  return (
    <div className="space-y-3">
      <div className="flex flex-wrap gap-1.5">
        {TIER_COLOR_PRESETS.map((preset) => {
          const isSelected = value.toLowerCase() === preset.value.toLowerCase()
          return (
            <button
              key={preset.value}
              type="button"
              onClick={() => onChange(preset.value)}
              title={preset.name}
              className={cn(
                'size-8 rounded-md border relative transition-all cursor-pointer hover:scale-105',
                isSelected ? 'border-foreground ring-2 ring-foreground/20' : 'border-border'
              )}
              style={{ background: preset.value }}
              aria-label={`Select ${preset.name}`}
            >
              {isSelected && (
                <Check
                  className="absolute inset-0 m-auto size-4"
                  style={{
                    color: getContrastColor(preset.value),
                  }}
                />
              )}
            </button>
          )
        })}
      </div>
      <div className="flex items-center gap-2">
        <div
          className="size-8 rounded-md border border-border shrink-0"
          style={{ background: value }}
        />
        <Input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="#000000"
          className="font-mono text-xs max-w-32"
          maxLength={7}
        />
        <span className="text-xs text-muted-foreground">Custom hex</span>
      </div>
    </div>
  )
}

// Simple luminance check — dark bg → white check, light bg → black check
function getContrastColor(hex: string): string {
  const r = parseInt(hex.slice(1, 3), 16)
  const g = parseInt(hex.slice(3, 5), 16)
  const b = parseInt(hex.slice(5, 7), 16)
  const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255
  return luminance > 0.5 ? '#000000' : '#ffffff'
}
