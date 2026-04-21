import { useState } from 'react'
import { toast } from 'sonner'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Separator } from '@/components/ui/separator'
import { PageContainer, PageHeader } from '@/components/prototype/PagePlaceholder'
import { TENANT } from '@/fixtures'

export function SettingsPage() {
  const [form, setForm] = useState({
    name: TENANT.name,
    email: 'rakib@loyalx.com',
    phone: '+880 1712 345 678',
    website: 'https://rakib.example.com',
    pointsLabel: TENANT.pointsLabel,
    description: 'A loyalty program for our premium customers to earn stars on every purchase.',
  })

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault()
    toast.success('Settings saved', { description: 'Your tenant profile has been updated.' })
  }

  return (
    <PageContainer>
      <PageHeader
        title="Settings"
        description="Manage your tenant profile and configuration"
      />

      <form onSubmit={handleSave} className="space-y-6 max-w-3xl">
        <Card>
          <CardHeader>
            <CardTitle>Tenant Profile</CardTitle>
            <CardDescription>
              Basic information about your organization. This information is visible to partners in the
              marketplace.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="name">Company name</Label>
                <Input
                  id="name"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Contact email</Label>
                <Input
                  id="email"
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="phone">Phone</Label>
                <Input
                  id="phone"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="website">Website</Label>
                <Input
                  id="website"
                  value={form.website}
                  onChange={(e) => setForm({ ...form, website: e.target.value })}
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="description">Description</Label>
              <Textarea
                id="description"
                rows={3}
                value={form.description}
                onChange={(e) => setForm({ ...form, description: e.target.value })}
              />
              <p className="text-xs text-muted-foreground">
                A short description shown on your public marketplace profile.
              </p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Loyalty Currency</CardTitle>
            <CardDescription>
              What your customers will see in the app. Change this any time.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="pointsLabel">Points label</Label>
                <Input
                  id="pointsLabel"
                  value={form.pointsLabel}
                  onChange={(e) => setForm({ ...form, pointsLabel: e.target.value })}
                  placeholder="e.g. Stars, Miles, Coins"
                />
                <p className="text-xs text-muted-foreground">
                  Defaults to "Points" if left blank.
                </p>
              </div>
              <div className="space-y-2">
                <Label htmlFor="currency">Transaction currency</Label>
                <Input id="currency" value="BDT (৳)" disabled />
                <p className="text-xs text-muted-foreground">
                  Locked to your region. Contact support to change.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Danger Zone</CardTitle>
            <CardDescription>Irreversible actions. Proceed with caution.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between gap-4 rounded-md border border-border p-4">
              <div>
                <p className="text-sm font-medium">Delete tenant account</p>
                <p className="text-xs text-muted-foreground mt-0.5">
                  Permanently remove all programs, tiers, rewards, and member data.
                </p>
              </div>
              <Button
                variant="destructive"
                size="sm"
                type="button"
                onClick={() =>
                  toast.error('Account deletion requires confirmation', {
                    description: 'Contact your account manager to proceed.',
                  })
                }
              >
                Delete account
              </Button>
            </div>
          </CardContent>
        </Card>

        <Separator />

        <div className="flex items-center justify-end gap-2">
          <Button variant="outline" type="button">
            Cancel
          </Button>
          <Button type="submit">Save changes</Button>
        </div>
      </form>
    </PageContainer>
  )
}
