import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
  CommandShortcut,
} from '@/components/ui/command'
import {
  Gift,
  Layers,
  Plus,
  RefreshCw,
  Sparkles,
  Palette,
  Users as RoleSwitchIcon,
  type LucideIcon,
} from 'lucide-react'
import { toast } from 'sonner'
import { useAuth } from '@/stores/auth-store'
import { useEntities } from '@/stores/entity-store'
import { useCommandPalette } from './command-palette-store'
import { ROLE_CONFIGS, type Role } from '@/lib/roles'

interface PaletteAction {
  id: string
  label: string
  icon: LucideIcon
  shortcut?: string
  keywords?: string[]
  onSelect: () => void
}

export function CommandPalette() {
  const open = useCommandPalette((s) => s.open)
  const setOpen = useCommandPalette((s) => s.setOpen)
  const navigate = useNavigate()
  const role = useAuth((s) => s.role)
  const setRole = useAuth((s) => s.setRole)
  const resetToEmpty = useEntities((s) => s.resetToEmpty)
  const resetToSeed = useEntities((s) => s.resetToSeed)
  const programs = useEntities((s) => s.programs)
  const rewards = useEntities((s) => s.rewards)

  const config = ROLE_CONFIGS[role]

  // Global ⌘K / Ctrl+K shortcut
  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if ((e.key === 'k' || e.key === 'K') && (e.metaKey || e.ctrlKey)) {
        e.preventDefault()
        setOpen(!open)
      }
    }
    document.addEventListener('keydown', down)
    return () => document.removeEventListener('keydown', down)
  }, [open, setOpen])

  function go(path: string) {
    navigate(path)
    setOpen(false)
  }

  function action(fn: () => void) {
    fn()
    setOpen(false)
  }

  // Quick create actions — role-aware
  const quickActions: PaletteAction[] =
    role === 'tenant'
      ? [
          {
            id: 'new-program',
            label: 'Create new program',
            icon: Plus,
            keywords: ['create', 'add', 'program'],
            onSelect: () => go('/programs/new'),
          },
          {
            id: 'new-tier',
            label: 'Create new tier',
            icon: Plus,
            keywords: ['create', 'add', 'tier', 'level'],
            onSelect: () => go('/tiers/new'),
          },
          {
            id: 'new-reward',
            label: 'Create new reward',
            icon: Plus,
            keywords: ['create', 'add', 'reward'],
            onSelect: () => go('/rewards/new'),
          },
          ...(programs.length > 0
            ? [
                {
                  id: 'new-rule',
                  label: `New earning rule in ${programs[0].name}`,
                  icon: Plus,
                  keywords: ['create', 'add', 'rule', 'earning'],
                  onSelect: () => go(`/programs/${programs[0].id}/rules/new`),
                },
              ]
            : []),
        ]
      : role === 'partner'
        ? [
            {
              id: 'new-offer',
              label: 'Create new offer',
              icon: Plus,
              keywords: ['create', 'add', 'offer'],
              onSelect: () => go('/offers/new'),
            },
          ]
        : []

  // Jump to specific entity
  const entityJumps: PaletteAction[] = [
    ...(role === 'tenant'
      ? programs.map((p) => ({
          id: `jump-program-${p.id}`,
          label: `Go to program · ${p.name}`,
          icon: Gift,
          keywords: ['program', p.name.toLowerCase(), p.type.toLowerCase()],
          onSelect: () => go(`/programs/${p.id}`),
        }))
      : []),
    ...(role === 'tenant'
      ? rewards.slice(0, 5).map((r) => ({
          id: `jump-reward-${r.id}`,
          label: `Go to reward · ${r.name}`,
          icon: Layers,
          keywords: ['reward', r.name.toLowerCase()],
          onSelect: () => go(`/rewards/${r.id}`),
        }))
      : []),
  ]

  // Utility actions
  const utilityActions: PaletteAction[] = [
    {
      id: 'design-system',
      label: 'Open design system',
      icon: Palette,
      keywords: ['tokens', 'components', 'dev'],
      onSelect: () => go('/design-system'),
    },
    {
      id: 'run-wizard',
      label: 'Run setup wizard (resets data)',
      icon: Sparkles,
      keywords: ['wizard', 'setup', 'onboarding', 'reset'],
      onSelect: () =>
        action(() => {
          resetToEmpty()
          navigate('/setup')
        }),
    },
    {
      id: 'reset-seed',
      label: 'Reset data to seed',
      icon: RefreshCw,
      keywords: ['reset', 'restore', 'defaults'],
      onSelect: () =>
        action(() => {
          resetToSeed()
          toast.success('Data reset to seed')
        }),
    },
  ]

  return (
    <CommandDialog
      open={open}
      onOpenChange={setOpen}
      title="Command menu"
      description="Navigate, create, or run utilities"
    >
      <CommandInput placeholder="Type a command or search..." />
      <CommandList>
        <CommandEmpty>No results found.</CommandEmpty>

        {quickActions.length > 0 && (
          <>
            <CommandGroup heading="Quick actions">
              {quickActions.map((a) => (
                <CommandItem
                  key={a.id}
                  onSelect={a.onSelect}
                  keywords={a.keywords}
                >
                  <a.icon />
                  <span>{a.label}</span>
                  {a.shortcut && <CommandShortcut>{a.shortcut}</CommandShortcut>}
                </CommandItem>
              ))}
            </CommandGroup>
            <CommandSeparator />
          </>
        )}

        {config.nav.map((group) => (
          <CommandGroup key={group.label} heading={group.label}>
            {group.items.map((item) => (
              <CommandItem
                key={item.href}
                onSelect={() => go(item.href)}
                keywords={[item.label.toLowerCase()]}
              >
                <item.icon />
                <span>{item.label}</span>
              </CommandItem>
            ))}
          </CommandGroup>
        ))}

        {entityJumps.length > 0 && (
          <>
            <CommandSeparator />
            <CommandGroup heading="Jump to">
              {entityJumps.map((a) => (
                <CommandItem
                  key={a.id}
                  onSelect={a.onSelect}
                  keywords={a.keywords}
                >
                  <a.icon />
                  <span>{a.label}</span>
                </CommandItem>
              ))}
            </CommandGroup>
          </>
        )}

        <CommandSeparator />
        <CommandGroup heading="Switch role">
          {(['tenant', 'platform', 'partner'] as Role[]).map((r) => {
            if (r === role) return null
            const cfg = ROLE_CONFIGS[r]
            return (
              <CommandItem
                key={r}
                onSelect={() =>
                  action(() => {
                    setRole(r)
                    toast.success(`Switched to ${cfg.label}`)
                  })
                }
                keywords={['switch', 'role', cfg.label.toLowerCase()]}
              >
                <RoleSwitchIcon />
                <span>Switch to {cfg.label}</span>
              </CommandItem>
            )
          })}
        </CommandGroup>

        <CommandSeparator />
        <CommandGroup heading="Utilities">
          {utilityActions.map((a) => (
            <CommandItem
              key={a.id}
              onSelect={a.onSelect}
              keywords={a.keywords}
            >
              <a.icon />
              <span>{a.label}</span>
            </CommandItem>
          ))}
        </CommandGroup>
      </CommandList>
    </CommandDialog>
  )
}

