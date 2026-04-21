import { useState } from 'react'
import { Plus, KeyRound, Copy, Check, MoreHorizontal } from 'lucide-react'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Checkbox } from '@/components/ui/checkbox'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { Badge } from '@/components/ui/badge'
import { toast } from 'sonner'
import { PageContainer, PageHeader } from '@/components/prototype/PagePlaceholder'
import { StatusBadge } from '@/components/prototype/StatusBadge'
import { EmptyState } from '@/components/prototype/EmptyState'
import { API_KEYS } from '@/fixtures'
import { formatDate, formatRelative } from '@/lib/format'

const SCOPES = [
  { id: 'loyalty:read', label: 'loyalty:read', desc: 'Read programs, tiers, rewards' },
  { id: 'loyalty:write', label: 'loyalty:write', desc: 'Create and update loyalty entities' },
  { id: 'events:write', label: 'events:write', desc: 'Ingest events (purchase, login, etc.)' },
  { id: 'events:read', label: 'events:read', desc: 'Read event history' },
  { id: 'redemptions:create', label: 'redemptions:create', desc: 'Create redemptions on behalf of members' },
  { id: 'webhooks:manage', label: 'webhooks:manage', desc: 'Create and manage webhook endpoints' },
]

export function ApiKeysPage() {
  const [createOpen, setCreateOpen] = useState(false)
  const [copiedId, setCopiedId] = useState<string | null>(null)

  const copyKey = async (prefix: string, id: string) => {
    await navigator.clipboard.writeText(prefix + '...')
    setCopiedId(id)
    setTimeout(() => setCopiedId(null), 1500)
    toast.success('API key prefix copied')
  }

  return (
    <PageContainer>
      <PageHeader
        title="API Keys"
        description="Manage SDK API keys for tenant integrations"
        actions={
          <Dialog open={createOpen} onOpenChange={setCreateOpen}>
            <DialogTrigger asChild>
              <Button size="sm">
                <Plus />
                Create Key
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-md">
              <DialogHeader>
                <DialogTitle>Create API key</DialogTitle>
                <DialogDescription>
                  API keys let your apps talk to LoyalX. You'll see the full key once — save it somewhere safe.
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-4 py-2">
                <div className="space-y-2">
                  <Label htmlFor="key-name">Name</Label>
                  <Input id="key-name" placeholder="e.g. mobile-app-prod" />
                </div>
                <div className="space-y-2">
                  <Label>Scopes</Label>
                  <div className="space-y-2 border border-border rounded-md p-3">
                    {SCOPES.map((scope) => (
                      <div key={scope.id} className="flex items-start gap-2">
                        <Checkbox id={scope.id} className="mt-0.5" />
                        <div className="min-w-0 flex-1">
                          <Label htmlFor={scope.id} className="font-mono text-xs font-medium">
                            {scope.label}
                          </Label>
                          <p className="text-xs text-muted-foreground mt-0.5">{scope.desc}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
              <DialogFooter>
                <Button variant="outline" onClick={() => setCreateOpen(false)}>
                  Cancel
                </Button>
                <Button
                  onClick={() => {
                    setCreateOpen(false)
                    toast.success('API key created', {
                      description: 'The full key was shown once. Store it safely.',
                    })
                  }}
                >
                  Create Key
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        }
      />

      {API_KEYS.length === 0 ? (
        <EmptyState
          icon={KeyRound}
          title="No API keys yet"
          description="Create your first API key to let your apps talk to LoyalX."
        />
      ) : (
        <div className="rounded-lg border border-border bg-card overflow-hidden">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Name</TableHead>
                <TableHead>Key Prefix</TableHead>
                <TableHead>Scopes</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Last Used</TableHead>
                <TableHead>Expires</TableHead>
                <TableHead className="w-8"></TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {API_KEYS.map((k) => (
                <TableRow key={k.id} className="hover:bg-muted/50">
                  <TableCell className="font-medium">{k.name}</TableCell>
                  <TableCell>
                    <button
                      onClick={() => copyKey(k.prefix, k.id)}
                      className="inline-flex items-center gap-1.5 font-mono text-xs bg-muted hover:bg-muted/70 px-2 py-1 rounded transition-colors cursor-pointer"
                    >
                      {k.prefix}…
                      {copiedId === k.id ? (
                        <Check className="size-3 text-success" />
                      ) : (
                        <Copy className="size-3" />
                      )}
                    </button>
                  </TableCell>
                  <TableCell>
                    <div className="flex flex-wrap gap-1">
                      {k.scopes.slice(0, 2).map((s) => (
                        <Badge key={s} variant="secondary" className="font-mono text-[10px]">
                          {s}
                        </Badge>
                      ))}
                      {k.scopes.length > 2 && (
                        <Badge variant="outline" className="text-[10px]">
                          +{k.scopes.length - 2}
                        </Badge>
                      )}
                    </div>
                  </TableCell>
                  <TableCell>
                    <StatusBadge status={k.status} />
                  </TableCell>
                  <TableCell className="text-muted-foreground text-xs">
                    {k.lastUsed ? formatRelative(k.lastUsed) : 'Never'}
                  </TableCell>
                  <TableCell className="text-muted-foreground text-xs">
                    {formatDate(k.expires)}
                  </TableCell>
                  <TableCell>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon-sm">
                          <MoreHorizontal />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem>Rotate</DropdownMenuItem>
                        <DropdownMenuItem>Edit Scopes</DropdownMenuItem>
                        <DropdownMenuItem className="text-destructive focus:text-destructive">
                          Revoke
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      )}
    </PageContainer>
  )
}
