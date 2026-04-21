import { BarChart3, TrendingUp, Users, Zap } from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { PageContainer, PageHeader } from '@/components/prototype/PagePlaceholder'

const FEATURES = [
  {
    icon: TrendingUp,
    title: 'Cohort analysis',
    description: 'Track member behavior across signup cohorts',
  },
  {
    icon: Users,
    title: 'Geographic breakdowns',
    description: 'See earning and redemption patterns by region',
  },
  {
    icon: BarChart3,
    title: 'Partner conversion',
    description: 'Measure which partner offers drive the most redemptions',
  },
  {
    icon: Zap,
    title: 'Scheduled reports',
    description: 'Auto-email weekly or monthly digests to stakeholders',
  },
]

export function AnalyticsPage() {
  return (
    <PageContainer>
      <PageHeader
        title="Analytics"
        description="Deep insights into program performance"
      />

      <Card className="mb-6">
        <CardHeader>
          <CardTitle>Coming soon</CardTitle>
          <CardDescription>
            Advanced analytics is in development. For now, the dashboard and ledger summary provide
            the key metrics you need.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {FEATURES.map((f) => (
              <div
                key={f.title}
                className="flex items-start gap-3 rounded-md border border-border bg-surface-muted p-3"
              >
                <div className="size-8 rounded-md bg-background border border-border flex items-center justify-center shrink-0">
                  <f.icon className="size-4" />
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-medium">{f.title}</p>
                  <p className="text-xs text-muted-foreground mt-0.5">{f.description}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-5 flex items-center gap-3 text-sm text-muted-foreground">
            <Button variant="outline" size="sm">
              Request early access
            </Button>
            <span className="text-xs">Expected Q3 2026</span>
          </div>
        </CardContent>
      </Card>
    </PageContainer>
  )
}
