import { Bell, Search, Command } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { useAuth } from '@/stores/auth-store'
import { ROLE_CONFIGS } from '@/lib/roles'
import { useCommandPalette } from './command-palette-store'

export function TopBar() {
  const role = useAuth((s) => s.role)
  const config = ROLE_CONFIGS[role]
  const setPaletteOpen = useCommandPalette((s) => s.setOpen)

  return (
    <header className="sticky top-3 z-30 bg-background/80 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-8">
        <div className="h-14 flex items-center justify-between border-b-[0.5px] border-border">
        {/* Left: context breadcrumb — aligned with page title below */}
        <div className="flex items-center gap-3 min-w-0">
          <span className="text-sm text-muted-foreground truncate">{config.user.context}</span>
        </div>

        {/* Right: search + notifications */}
        <div className="flex items-center gap-2">
          <Tooltip>
            <TooltipTrigger asChild>
              <button
                className="flex items-center gap-2 h-9 px-3 rounded-full bg-card border border-border text-muted-foreground text-sm transition-colors hover:border-foreground/30 cursor-pointer"
                onClick={() => setPaletteOpen(true)}
              >
                <Search className="size-4" />
                <span className="hidden md:inline">Search...</span>
                <kbd className="hidden md:inline-flex ml-2 h-5 items-center gap-1 rounded border border-border bg-muted px-1.5 text-[10px] font-mono text-muted-foreground">
                  <Command className="size-3" />K
                </kbd>
              </button>
            </TooltipTrigger>
            <TooltipContent>Search (⌘K)</TooltipContent>
          </Tooltip>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="ghost"
                size="icon-sm"
                className="relative bg-card border border-border hover:bg-card hover:border-foreground/30 size-9 rounded-full"
              >
                <Bell className="size-4" />
                <Badge className="absolute -top-0.5 -right-0.5 h-4 min-w-4 px-1 text-[10px] bg-destructive text-destructive-foreground hover:bg-destructive">
                  3
                </Badge>
              </Button>
            </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-80">
            <DropdownMenuLabel>Notifications</DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem className="flex flex-col items-start gap-0.5 py-2.5">
              <p className="text-sm">New partnership request from bata</p>
              <p className="text-xs text-muted-foreground">2 minutes ago</p>
            </DropdownMenuItem>
            <DropdownMenuItem className="flex flex-col items-start gap-0.5 py-2.5">
              <p className="text-sm">Program 'Rekib er Program' hit 10k points issued</p>
              <p className="text-xs text-muted-foreground">1 hour ago</p>
            </DropdownMenuItem>
            <DropdownMenuItem className="flex flex-col items-start gap-0.5 py-2.5">
              <p className="text-sm">Voucher codes running low for 20% Bata disc.</p>
              <p className="text-xs text-muted-foreground">Yesterday</p>
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem className="justify-center text-sm text-muted-foreground">
              View all notifications
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
        </div>
      </div>
      </div>
    </header>
  )
}
