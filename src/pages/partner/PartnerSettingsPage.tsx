import { useState } from 'react'
import { toast } from 'sonner'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Separator } from '@/components/ui/separator'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { PageContainer, PageHeader } from '@/components/prototype/PagePlaceholder'
import { PARTNER, REWARD_CATEGORIES } from '@/fixtures'

export function PartnerSettingsPage() {
  const [form, setForm] = useState({
    name: PARTNER.name,
    category: PARTNER.category,
    email: PARTNER.email,
    website: PARTNER.website,
    description: PARTNER.description,
    payoutMethod: 'bkash',
    payoutAccount: '+880 1712 345 678',
    payoutFrequency: 'monthly',
  })

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault()
    toast.success('Settings saved', { description: 'Your partner profile has been updated.' })
  }

  return (
    <PageContainer>
      <PageHeader
        title="Settings"
        description="Manage your partner profile, payout method, and preferences."
      />

      <form onSubmit={handleSave} className="space-y-6 max-w-3xl">
        <Card>
          <CardHeader>
            <CardTitle>Partner profile</CardTitle>
            <CardDescription>
              How your brand appears in the LoyalX marketplace to tenants.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="name">Brand name</Label>
                <Input
                  id="name"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="category">Primary category</Label>
                <Select
                  value={form.category}
                  onValueChange={(val) => setForm({ ...form, category: val })}
                >
                  <SelectTrigger id="category">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {REWARD_CATEGORIES.filter((c) => c !== 'Other').map((c) => (
                      <SelectItem key={c} value={c}>
                        {c}
                      </SelectItem>
                    ))}
                    <SelectItem value="Retail">Retail</SelectItem>
                  </SelectContent>
                </Select>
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
                A short description shown on your marketplace profile.
              </p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Payout method</CardTitle>
            <CardDescription>Where LoyalX sends your commission earnings.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="payout-method">Method</Label>
                <Select
                  value={form.payoutMethod}
                  onValueChange={(val) => setForm({ ...form, payoutMethod: val })}
                >
                  <SelectTrigger id="payout-method">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="bkash">bKash</SelectItem>
                    <SelectItem value="nagad">Nagad</SelectItem>
                    <SelectItem value="bank">Bank transfer</SelectItem>
                    <SelectItem value="sslcommerz">SSLCommerz</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="payout-account">Account / number</Label>
                <Input
                  id="payout-account"
                  value={form.payoutAccount}
                  onChange={(e) => setForm({ ...form, payoutAccount: e.target.value })}
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="payout-frequency">Payout frequency</Label>
              <Select
                value={form.payoutFrequency}
                onValueChange={(val) => setForm({ ...form, payoutFrequency: val })}
              >
                <SelectTrigger id="payout-frequency" className="max-w-xs">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="weekly">Weekly (every Monday)</SelectItem>
                  <SelectItem value="monthly">Monthly (5th of each month)</SelectItem>
                  <SelectItem value="quarterly">Quarterly</SelectItem>
                </SelectContent>
              </Select>
              <p className="text-xs text-muted-foreground">
                Settlements below ৳500 roll over to the next cycle.
              </p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Notifications</CardTitle>
            <CardDescription>
              Which events should send you an email. In-app notifications are always on.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3 text-sm">
              <Toggle label="New partnership invitation" defaultChecked />
              <Toggle label="Offer review status update" defaultChecked />
              <Toggle label="Weekly redemption summary" defaultChecked={false} />
              <Toggle label="Settlement paid" defaultChecked />
              <Toggle label="Platform announcements" defaultChecked={false} />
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

function Toggle({ label, defaultChecked }: { label: string; defaultChecked?: boolean }) {
  const [on, setOn] = useState(!!defaultChecked)
  return (
    <label className="flex items-center justify-between gap-3 cursor-pointer py-1">
      <span>{label}</span>
      <button
        type="button"
        role="switch"
        aria-checked={on}
        onClick={() => setOn(!on)}
        className={`relative inline-flex h-5 w-9 shrink-0 items-center rounded-full transition-colors ${
          on ? 'bg-foreground' : 'bg-muted'
        }`}
      >
        <span
          className={`inline-block size-4 rounded-full bg-background transition-transform ${
            on ? 'translate-x-4.5' : 'translate-x-0.5'
          }`}
        />
      </button>
    </label>
  )
}
