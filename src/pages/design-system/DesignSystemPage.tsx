import { Link } from 'react-router-dom'
import { ArrowLeft, Check, AlertCircle, X, Info, TrendingUp } from 'lucide-react'
import { toast } from 'sonner'

import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { Checkbox } from '@/components/ui/checkbox'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import { Switch } from '@/components/ui/switch'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Separator } from '@/components/ui/separator'
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { SectionHeader, SubsectionHeader, TokenSwatch } from './components/TokenSwatch'

const NAV_SECTIONS = [
  { id: 'colors', label: 'Colors' },
  { id: 'status', label: 'Status Tokens' },
  { id: 'typography', label: 'Typography' },
  { id: 'spacing', label: 'Spacing' },
  { id: 'radii', label: 'Radii' },
  { id: 'shadows', label: 'Shadows' },
  { id: 'buttons', label: 'Buttons' },
  { id: 'badges', label: 'Badges' },
  { id: 'inputs', label: 'Inputs' },
  { id: 'selections', label: 'Selections' },
  { id: 'cards', label: 'Cards' },
  { id: 'tabs', label: 'Tabs' },
  { id: 'tables', label: 'Tables' },
  { id: 'overlays', label: 'Overlays' },
  { id: 'feedback', label: 'Feedback' },
  { id: 'avatars', label: 'Avatars' },
]

export function DesignSystemPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Top bar */}
      <header className="sticky top-0 z-40 border-b border-border bg-background/80 backdrop-blur-md">
        <div className="mx-auto max-w-7xl flex items-center justify-between px-8 h-14">
          <div className="flex items-center gap-3">
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              <ArrowLeft className="size-3.5" />
              Back
            </Link>
            <Separator orientation="vertical" className="h-4" />
            <span className="text-sm font-medium">Design System</span>
            <Badge variant="secondary" className="text-xs">
              v0.1 · Phase 1
            </Badge>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-xs text-muted-foreground">LoyalX Prototype</span>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-7xl px-8 py-10 flex gap-10">
        {/* Sidebar TOC */}
        <aside className="hidden lg:block w-48 shrink-0">
          <div className="sticky top-24">
            <p className="text-xs font-medium tracking-widest text-muted-foreground uppercase mb-3">
              Contents
            </p>
            <nav className="space-y-1">
              {NAV_SECTIONS.map((section) => (
                <a
                  key={section.id}
                  href={`#${section.id}`}
                  className="block text-sm text-muted-foreground hover:text-foreground transition-colors py-1"
                >
                  {section.label}
                </a>
              ))}
            </nav>
          </div>
        </aside>

        {/* Main content */}
        <main className="flex-1 min-w-0 space-y-16 pb-20">
          {/* Intro */}
          <div className="space-y-3">
            <h1 className="text-4xl font-semibold tracking-tight">LoyalX Design System</h1>
            <p className="text-muted-foreground max-w-2xl">
              Foundation tokens and primitive components for the LoyalX admin console prototype.
              Monochrome palette (black/white/grey) themeable via CSS variables — swap{' '}
              <code className="px-1.5 py-0.5 bg-muted rounded text-xs font-mono">--color-brand</code>{' '}
              to introduce a brand color without refactoring.
            </p>
          </div>

          {/* Colors */}
          <section>
            <SectionHeader
              id="colors"
              title="Colors"
              description="Three-layer token architecture: primitive → semantic → component."
            />

            <SubsectionHeader
              title="Brand"
              description="Currently monochrome. Replace --color-brand to theme the entire system."
            />
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
              <TokenSwatch name="Brand" token="--color-brand" className="bg-brand" />
              <TokenSwatch
                name="Brand Hover"
                token="--color-brand-hover"
                className="bg-brand-hover"
              />
              <TokenSwatch
                name="Brand Subtle"
                token="--color-brand-subtle"
                className="bg-brand-subtle"
              />
            </div>

            <SubsectionHeader title="Surfaces" />
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
              <TokenSwatch name="Background" token="--color-background" className="bg-background" />
              <TokenSwatch name="Surface" token="--color-surface" className="bg-surface" />
              <TokenSwatch
                name="Surface Muted"
                token="--color-surface-muted"
                className="bg-surface-muted"
              />
              <TokenSwatch
                name="Surface Subtle"
                token="--color-surface-subtle"
                className="bg-surface-subtle"
              />
              <TokenSwatch name="Card" token="--color-card" className="bg-card" />
              <TokenSwatch name="Popover" token="--color-popover" className="bg-popover" />
            </div>

            <SubsectionHeader title="Text + Foreground" />
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
              <TokenSwatch
                name="Foreground"
                token="--color-foreground"
                className="bg-foreground"
                textOnSwatch
              />
              <TokenSwatch
                name="Muted Foreground"
                token="--color-muted-foreground"
                className="bg-muted-foreground"
                textOnSwatch
              />
              <TokenSwatch
                name="Primary Foreground"
                token="--color-primary-foreground"
                className="bg-primary-foreground"
              />
            </div>

            <SubsectionHeader title="Neutral Scale" description="12 steps for fine-grained control." />
            <div className="grid grid-cols-4 md:grid-cols-6 gap-2">
              {[50, 100, 150, 200, 300, 400, 500, 600, 700, 800, 900, 950].map((step) => (
                <div key={step} className="text-center">
                  <div
                    className="h-12 rounded-md border border-border"
                    style={{ background: `var(--color-neutral-${step})` }}
                  />
                  <p className="text-xs mt-1 font-mono text-muted-foreground">{step}</p>
                </div>
              ))}
            </div>

            <SubsectionHeader
              title="Semantic Intent"
              description="For system feedback — success, warning, danger, info."
            />
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              <TokenSwatch name="Success" token="--color-success" className="bg-success" />
              <TokenSwatch name="Warning" token="--color-warning" className="bg-warning" />
              <TokenSwatch
                name="Destructive"
                token="--color-destructive"
                className="bg-destructive"
              />
              <TokenSwatch name="Info" token="--color-info" className="bg-info" />
            </div>

            <SubsectionHeader title="Borders" />
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
              <TokenSwatch name="Border" token="--color-border" className="bg-border" />
              <TokenSwatch
                name="Border Strong"
                token="--color-border-strong"
                className="bg-border-strong"
              />
              <TokenSwatch name="Ring" token="--color-ring" className="bg-ring" />
            </div>
          </section>

          {/* Status tokens */}
          <section>
            <SectionHeader
              id="status"
              title="Status Badges"
              description="Pre-mapped combinations for common entity states across LoyalX."
            />
            <div className="flex flex-wrap gap-3">
              <Badge className="bg-[var(--color-status-draft-bg)] text-[var(--color-status-draft-fg)] hover:bg-[var(--color-status-draft-bg)]">
                Draft
              </Badge>
              <Badge className="bg-[var(--color-status-active-bg)] text-[var(--color-status-active-fg)] hover:bg-[var(--color-status-active-bg)]">
                Active
              </Badge>
              <Badge className="bg-[var(--color-status-paused-bg)] text-[var(--color-status-paused-fg)] hover:bg-[var(--color-status-paused-bg)]">
                Paused
              </Badge>
              <Badge className="bg-[var(--color-status-archived-bg)] text-[var(--color-status-archived-fg)] hover:bg-[var(--color-status-archived-bg)]">
                Archived
              </Badge>
              <Badge className="bg-[var(--color-status-failed-bg)] text-[var(--color-status-failed-fg)] hover:bg-[var(--color-status-failed-bg)]">
                Failed
              </Badge>
            </div>
          </section>

          {/* Typography */}
          <section>
            <SectionHeader
              id="typography"
              title="Typography"
              description="Inter for UI, JetBrains Mono for numerics and code. Tabular numerals enabled on data."
            />
            <div className="space-y-6 rounded-lg border border-border bg-card p-6">
              <div>
                <p className="text-5xl font-semibold tracking-tight">Display 5xl</p>
                <p className="text-xs text-muted-foreground mt-1 font-mono">text-5xl · 36px · 600</p>
              </div>
              <div>
                <p className="text-4xl font-semibold tracking-tight">Heading 4xl</p>
                <p className="text-xs text-muted-foreground mt-1 font-mono">text-4xl · 30px · 600</p>
              </div>
              <div>
                <p className="text-3xl font-semibold tracking-tight">Heading 3xl</p>
                <p className="text-xs text-muted-foreground mt-1 font-mono">text-3xl · 24px · 600</p>
              </div>
              <div>
                <p className="text-2xl font-semibold">Heading 2xl</p>
                <p className="text-xs text-muted-foreground mt-1 font-mono">text-2xl · 20px · 600</p>
              </div>
              <div>
                <p className="text-xl font-medium">Heading xl</p>
                <p className="text-xs text-muted-foreground mt-1 font-mono">text-xl · 18px · 500</p>
              </div>
              <div>
                <p className="text-lg">Body lg</p>
                <p className="text-xs text-muted-foreground mt-1 font-mono">text-lg · 16px · 400</p>
              </div>
              <div>
                <p className="text-base">
                  Body base — this is the default body size for the dashboard. All tables, forms, and
                  paragraphs use this by default.
                </p>
                <p className="text-xs text-muted-foreground mt-1 font-mono">
                  text-base · 14px · 400
                </p>
              </div>
              <div>
                <p className="text-sm">Body sm — helper text, labels.</p>
                <p className="text-xs text-muted-foreground mt-1 font-mono">text-sm · 13px · 400</p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Caption xs — microcopy, metadata.</p>
                <p className="text-xs text-muted-foreground mt-1 font-mono">text-xs · 12px · 400</p>
              </div>
              <Separator />
              <div>
                <p className="font-mono text-base tabular-nums">
                  1,234,567.89 ৳ · +998 pts · 30.0%
                </p>
                <p className="text-xs text-muted-foreground mt-1 font-mono">
                  JetBrains Mono · tabular-nums
                </p>
              </div>
            </div>
          </section>

          {/* Spacing */}
          <section>
            <SectionHeader
              id="spacing"
              title="Spacing"
              description="4px base grid. Tailwind default scale (0.5, 1, 1.5, 2, 3, 4, 6, 8, 12, 16, 20, 24)."
            />
            <div className="space-y-2">
              {[1, 2, 3, 4, 6, 8, 12, 16, 20, 24].map((step) => (
                <div key={step} className="flex items-center gap-4">
                  <span className="w-16 text-xs font-mono text-muted-foreground">
                    {step * 4}px
                  </span>
                  <span className="w-12 text-xs font-mono text-muted-foreground">
                    space-{step}
                  </span>
                  <div className="h-4 bg-foreground/80 rounded-sm" style={{ width: `${step * 4}px` }} />
                </div>
              ))}
            </div>
          </section>

          {/* Radii */}
          <section>
            <SectionHeader id="radii" title="Radii" description="Border radius scale." />
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                { name: 'xs', token: '--radius-xs', value: '4px' },
                { name: 'sm', token: '--radius-sm', value: '6px' },
                { name: 'md (default)', token: '--radius-md', value: '8px' },
                { name: 'lg', token: '--radius-lg', value: '12px' },
                { name: 'xl', token: '--radius-xl', value: '16px' },
                { name: '2xl', token: '--radius-2xl', value: '20px' },
                { name: 'full', token: '--radius-full', value: '9999px' },
              ].map((r) => (
                <div key={r.name} className="rounded-md border border-border bg-card p-4 text-center">
                  <div
                    className="h-16 bg-foreground/80 mx-auto mb-2 w-16"
                    style={{ borderRadius: `var(${r.token})` }}
                  />
                  <p className="text-sm font-medium">{r.name}</p>
                  <p className="text-xs text-muted-foreground font-mono">{r.value}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Shadows */}
          <section>
            <SectionHeader id="shadows" title="Shadows" description="Subtle elevation scale." />
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                { name: 'xs', class: 'shadow-xs' },
                { name: 'sm', class: 'shadow-sm' },
                { name: 'md', class: 'shadow-md' },
                { name: 'lg', class: 'shadow-lg' },
              ].map((s) => (
                <div key={s.name} className="bg-card rounded-lg p-6 text-center">
                  <div className={`${s.class} bg-card h-16 w-full rounded-md border border-border`} />
                  <p className="text-sm font-medium mt-3">{s.name}</p>
                  <p className="text-xs text-muted-foreground font-mono">{s.class}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Buttons */}
          <section>
            <SectionHeader
              id="buttons"
              title="Buttons"
              description="Primary action anchors. Use one primary CTA per view."
            />
            <div className="rounded-lg border border-border bg-card p-6 space-y-6">
              <div>
                <SubsectionHeader title="Variants" />
                <div className="flex flex-wrap gap-3">
                  <Button>Default</Button>
                  <Button variant="secondary">Secondary</Button>
                  <Button variant="outline">Outline</Button>
                  <Button variant="ghost">Ghost</Button>
                  <Button variant="link">Link</Button>
                  <Button variant="destructive">Destructive</Button>
                </div>
              </div>
              <div>
                <SubsectionHeader title="Sizes" />
                <div className="flex flex-wrap items-center gap-3">
                  <Button size="xs">Extra Small</Button>
                  <Button size="sm">Small</Button>
                  <Button size="default">Default</Button>
                  <Button size="lg">Large</Button>
                </div>
              </div>
              <div>
                <SubsectionHeader title="With Icon" />
                <div className="flex flex-wrap gap-3">
                  <Button>
                    <Check />
                    Confirm
                  </Button>
                  <Button variant="outline">
                    <TrendingUp />
                    View Analytics
                  </Button>
                  <Button variant="destructive">
                    <X />
                    Remove
                  </Button>
                </div>
              </div>
              <div>
                <SubsectionHeader title="States" />
                <div className="flex flex-wrap gap-3">
                  <Button>Normal</Button>
                  <Button disabled>Disabled</Button>
                  <Button>
                    <span className="inline-block size-3 rounded-full border-2 border-current border-t-transparent animate-spin" />
                    Loading
                  </Button>
                </div>
              </div>
            </div>
          </section>

          {/* Badges */}
          <section>
            <SectionHeader id="badges" title="Badges" />
            <div className="rounded-lg border border-border bg-card p-6">
              <div className="flex flex-wrap gap-3">
                <Badge>Default</Badge>
                <Badge variant="secondary">Secondary</Badge>
                <Badge variant="outline">Outline</Badge>
                <Badge variant="destructive">Destructive</Badge>
              </div>
            </div>
          </section>

          {/* Inputs */}
          <section>
            <SectionHeader
              id="inputs"
              title="Form Inputs"
              description="Labels always visible. Helper text beneath the field."
            />
            <div className="rounded-lg border border-border bg-card p-6 space-y-6 max-w-2xl">
              <div className="space-y-2">
                <Label htmlFor="ex-name">Program Name</Label>
                <Input id="ex-name" placeholder="e.g. Star Rewards" />
                <p className="text-xs text-muted-foreground">
                  The internal name for your program. Not shown to end users.
                </p>
              </div>
              <div className="space-y-2">
                <Label htmlFor="ex-error">Points Cost</Label>
                <Input id="ex-error" defaultValue="abc" aria-invalid />
                <p className="text-xs text-destructive">Please enter a valid number</p>
              </div>
              <div className="space-y-2">
                <Label htmlFor="ex-disabled">Tenant ID</Label>
                <Input id="ex-disabled" defaultValue="c5616dc2-f3b1-44e3-962e" disabled />
              </div>
              <div className="space-y-2">
                <Label htmlFor="ex-textarea">Description</Label>
                <Textarea id="ex-textarea" placeholder="Describe what this program rewards and who it's for" />
              </div>
            </div>
          </section>

          {/* Selections */}
          <section>
            <SectionHeader id="selections" title="Selection Controls" />
            <div className="rounded-lg border border-border bg-card p-6 space-y-6 max-w-2xl">
              <div>
                <SubsectionHeader title="Select (dropdown)" />
                <Select>
                  <SelectTrigger className="w-full max-w-sm">
                    <SelectValue placeholder="Choose a program type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="loyalty">Loyalty</SelectItem>
                    <SelectItem value="cashback">Cashback</SelectItem>
                    <SelectItem value="referral">Referral</SelectItem>
                    <SelectItem value="campaign">Campaign</SelectItem>
                    <SelectItem value="hybrid">Hybrid</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <SubsectionHeader title="Radio Group" />
                <RadioGroup defaultValue="balance" className="gap-3">
                  <div className="flex items-center gap-2">
                    <RadioGroupItem value="balance" id="r-balance" />
                    <Label htmlFor="r-balance" className="font-normal">
                      Points balance
                    </Label>
                  </div>
                  <div className="flex items-center gap-2">
                    <RadioGroupItem value="lifetime" id="r-lifetime" />
                    <Label htmlFor="r-lifetime" className="font-normal">
                      Lifetime earned
                    </Label>
                  </div>
                  <div className="flex items-center gap-2">
                    <RadioGroupItem value="both" id="r-both" />
                    <Label htmlFor="r-both" className="font-normal">
                      Both
                    </Label>
                  </div>
                </RadioGroup>
              </div>
              <div>
                <SubsectionHeader title="Checkbox" />
                <div className="space-y-3">
                  <div className="flex items-center gap-2">
                    <Checkbox id="c-purchase" defaultChecked />
                    <Label htmlFor="c-purchase" className="font-normal">
                      Purchase rewards
                    </Label>
                  </div>
                  <div className="flex items-center gap-2">
                    <Checkbox id="c-signup" />
                    <Label htmlFor="c-signup" className="font-normal">
                      Signup bonus
                    </Label>
                  </div>
                </div>
              </div>
              <div>
                <SubsectionHeader title="Switch" />
                <div className="flex items-center gap-3">
                  <Switch id="s-stock" defaultChecked />
                  <Label htmlFor="s-stock" className="font-normal">
                    Unlimited stock
                  </Label>
                </div>
              </div>
            </div>
          </section>

          {/* Cards */}
          <section>
            <SectionHeader id="cards" title="Cards" />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Card>
                <CardHeader>
                  <CardTitle>Active Programs</CardTitle>
                  <CardDescription>Earning & redemption programs</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-4xl font-semibold tabular-nums">2</p>
                  <p className="text-xs text-muted-foreground mt-2">↑ 1 new this month</p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader>
                  <CardTitle>Points Issued (30d)</CardTitle>
                  <CardDescription>Across all active programs</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-4xl font-semibold tabular-nums">15,240</p>
                  <p className="text-xs text-muted-foreground mt-2">↑ 12% vs previous period</p>
                </CardContent>
              </Card>
            </div>
          </section>

          {/* Tabs */}
          <section>
            <SectionHeader id="tabs" title="Tabs" />
            <Tabs defaultValue="details" className="w-full max-w-2xl">
              <TabsList>
                <TabsTrigger value="details">Details</TabsTrigger>
                <TabsTrigger value="rules">Earning Rules</TabsTrigger>
                <TabsTrigger value="members">Members</TabsTrigger>
              </TabsList>
              <TabsContent value="details" className="rounded-lg border border-border bg-card p-4 mt-2">
                <p className="text-sm text-muted-foreground">Details tab content.</p>
              </TabsContent>
              <TabsContent value="rules" className="rounded-lg border border-border bg-card p-4 mt-2">
                <p className="text-sm text-muted-foreground">Earning Rules tab content.</p>
              </TabsContent>
              <TabsContent value="members" className="rounded-lg border border-border bg-card p-4 mt-2">
                <p className="text-sm text-muted-foreground">Members tab content.</p>
              </TabsContent>
            </Tabs>
          </section>

          {/* Tables */}
          <section>
            <SectionHeader
              id="tables"
              title="Tables"
              description="Tabular numerics enabled. Row hover state for scannability."
            />
            <div className="rounded-lg border border-border bg-card overflow-hidden">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Program</TableHead>
                    <TableHead>Type</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">Points Issued</TableHead>
                    <TableHead>Created</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  <TableRow>
                    <TableCell className="font-medium">Star Rewards Program</TableCell>
                    <TableCell>Loyalty</TableCell>
                    <TableCell>
                      <Badge className="bg-[var(--color-status-draft-bg)] text-[var(--color-status-draft-fg)] hover:bg-[var(--color-status-draft-bg)]">
                        Draft
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right tabular-nums">—</TableCell>
                    <TableCell className="text-muted-foreground">Apr 15, 2026</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell className="font-medium">Rekib er Program</TableCell>
                    <TableCell>Loyalty</TableCell>
                    <TableCell>
                      <Badge className="bg-[var(--color-status-active-bg)] text-[var(--color-status-active-fg)] hover:bg-[var(--color-status-active-bg)]">
                        Active
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right tabular-nums">15,240</TableCell>
                    <TableCell className="text-muted-foreground">Apr 15, 2026</TableCell>
                  </TableRow>
                </TableBody>
              </Table>
            </div>
          </section>

          {/* Overlays */}
          <section>
            <SectionHeader id="overlays" title="Overlays" />
            <div className="rounded-lg border border-border bg-card p-6 flex flex-wrap gap-3">
              <Dialog>
                <DialogTrigger asChild>
                  <Button variant="outline">Open Dialog</Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>Deactivate program?</DialogTitle>
                    <DialogDescription>
                      Members will stop earning points immediately. Existing balances remain intact.
                      You can reactivate the program later.
                    </DialogDescription>
                  </DialogHeader>
                  <DialogFooter>
                    <Button variant="outline">Cancel</Button>
                    <Button variant="destructive">Deactivate</Button>
                  </DialogFooter>
                </DialogContent>
              </Dialog>

              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="outline">Open Dropdown</Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="start">
                  <DropdownMenuLabel>Actions</DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem>Edit</DropdownMenuItem>
                  <DropdownMenuItem>Duplicate</DropdownMenuItem>
                  <DropdownMenuItem>Pause</DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem className="text-destructive focus:text-destructive">
                    Delete
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>

              <Tooltip>
                <TooltipTrigger asChild>
                  <Button variant="outline">Hover for Tooltip</Button>
                </TooltipTrigger>
                <TooltipContent>
                  <p>Tooltip content example</p>
                </TooltipContent>
              </Tooltip>
            </div>
          </section>

          {/* Feedback */}
          <section>
            <SectionHeader
              id="feedback"
              title="Feedback"
              description="Toast confirmations after every CRUD action."
            />
            <div className="rounded-lg border border-border bg-card p-6 flex flex-wrap gap-3">
              <Button variant="outline" onClick={() => toast.success('Program created as Draft')}>
                <Check />
                Success toast
              </Button>
              <Button
                variant="outline"
                onClick={() =>
                  toast('Rule paused', { description: 'Members will stop earning from this rule.' })
                }
              >
                <Info />
                Info toast
              </Button>
              <Button
                variant="outline"
                onClick={() =>
                  toast.warning('Tier thresholds overlap', {
                    description: 'Gold (2000–9999) and Platinum (2000–15000) overlap at 2,000.',
                  })
                }
              >
                <AlertCircle />
                Warning toast
              </Button>
              <Button variant="outline" onClick={() => toast.error('Failed to create reward')}>
                <X />
                Error toast
              </Button>
            </div>
          </section>

          {/* Avatars */}
          <section>
            <SectionHeader id="avatars" title="Avatars" />
            <div className="rounded-lg border border-border bg-card p-6 flex items-center gap-3">
              <Avatar>
                <AvatarFallback>RU</AvatarFallback>
              </Avatar>
              <Avatar className="size-8">
                <AvatarFallback className="text-xs">PA</AvatarFallback>
              </Avatar>
              <Avatar className="size-10">
                <AvatarFallback>PT</AvatarFallback>
              </Avatar>
            </div>
          </section>

          {/* Footer */}
          <div className="pt-8 border-t border-border">
            <p className="text-xs text-muted-foreground">
              LoyalX Design System · Phase 1 Foundation · Monochrome tokens · Inter · JetBrains Mono
            </p>
          </div>
        </main>
      </div>
    </div>
  )
}
