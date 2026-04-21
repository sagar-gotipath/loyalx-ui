import { useEffect, useState } from 'react'
import { Palette, Check } from 'lucide-react'
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover'

export type Theme =
  | 'mono'
  | 'pastel'
  | 'citron'
  | 'sand'
  | 'navy-cream'
  | 'powder'
  | 'teal'

const STORAGE_KEY = 'loyalx.theme'

type ThemeDef = {
  id: Theme
  name: string
  description: string
  swatches: [string, string, string]
}

const THEMES: ThemeDef[] = [
  {
    id: 'mono',
    name: 'Mono',
    description: 'Neutral greyscale',
    swatches: ['#171717', '#a3a3a3', '#fbfbfa'],
  },
  {
    id: 'pastel',
    name: 'Pastel',
    description: 'Warm bento pastels',
    swatches: ['#fdd4be', '#cfe8d7', '#e5def2'],
  },
  {
    id: 'citron',
    name: 'Citron',
    description: 'Olive + charcoal',
    swatches: ['#d0ca5e', '#282522', '#f7f5e8'],
  },
  {
    id: 'sand',
    name: 'Sand',
    description: 'Warm tan + cream',
    swatches: ['#d0bb9f', '#f3ece3', '#2c2c2c'],
  },
  {
    id: 'navy-cream',
    name: 'Navy Cream',
    description: 'Deep navy + cream',
    swatches: ['#222c49', '#e8e1d0', '#ffffff'],
  },
  {
    id: 'powder',
    name: 'Powder',
    description: 'Powder blue + deep teal',
    swatches: ['#a7d2e7', '#133e4a', '#eef3f6'],
  },
  {
    id: 'teal',
    name: 'Teal',
    description: 'Rich teal + warm cream',
    swatches: ['#134455', '#e9e8e3', '#252829'],
  },
]

const THEME_CLASSES = THEMES.filter((t) => t.id !== 'mono').map(
  (t) => `theme-${t.id}`,
)

function applyTheme(theme: Theme) {
  const root = document.documentElement
  root.classList.remove(...THEME_CLASSES)
  if (theme !== 'mono') {
    root.classList.add(`theme-${theme}`)
  }
}

export function initTheme() {
  const saved = (localStorage.getItem(STORAGE_KEY) as Theme | null) ?? 'mono'
  applyTheme(saved)
}

export function ThemeToggle() {
  const [theme, setTheme] = useState<Theme>(() => {
    if (typeof window === 'undefined') return 'mono'
    return (localStorage.getItem(STORAGE_KEY) as Theme | null) ?? 'mono'
  })
  const [open, setOpen] = useState(false)

  useEffect(() => {
    applyTheme(theme)
    localStorage.setItem(STORAGE_KEY, theme)
  }, [theme])

  const current = THEMES.find((t) => t.id === theme) ?? THEMES[0]

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <button
          className="fixed bottom-5 right-5 z-50 flex items-center gap-2 rounded-full bg-foreground text-background px-3.5 py-2 text-xs font-medium shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all"
          aria-label="Theme picker"
        >
          <Palette className="size-3.5" />
          <span className="flex items-center gap-1.5">
            {current.swatches.map((c, i) => (
              <span
                key={i}
                className="size-2.5 rounded-full border border-white/20"
                style={{ background: c }}
              />
            ))}
          </span>
          <span className="font-semibold">{current.name}</span>
        </button>
      </PopoverTrigger>
      <PopoverContent
        side="top"
        align="end"
        className="w-72 p-1.5"
        sideOffset={8}
      >
        <div className="px-2.5 py-1.5">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
            Theme
          </p>
        </div>
        <div className="space-y-0.5">
          {THEMES.map((t) => {
            const isActive = t.id === theme
            return (
              <button
                key={t.id}
                onClick={() => {
                  setTheme(t.id)
                  setOpen(false)
                }}
                className={`w-full flex items-center gap-3 rounded-md px-2.5 py-2 text-left hover:bg-muted transition-colors ${
                  isActive ? 'bg-muted' : ''
                }`}
              >
                <div className="flex items-center gap-1">
                  {t.swatches.map((c, i) => (
                    <span
                      key={i}
                      className="size-4 rounded-full border border-border"
                      style={{ background: c }}
                    />
                  ))}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium leading-tight">{t.name}</p>
                  <p className="text-[11px] text-muted-foreground leading-tight mt-0.5">
                    {t.description}
                  </p>
                </div>
                {isActive && (
                  <Check className="size-3.5 text-foreground shrink-0" />
                )}
              </button>
            )
          })}
        </div>
      </PopoverContent>
    </Popover>
  )
}
