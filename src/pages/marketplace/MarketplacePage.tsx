import { useMemo, useState } from 'react'
import { Star, ShoppingBag } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { toast } from 'sonner'
import { PageContainer, PageHeader } from '@/components/prototype/PagePlaceholder'
import { EmptyState } from '@/components/prototype/EmptyState'
import { FilterBar, SearchInput } from '@/components/prototype/Filters'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { MARKETPLACE_OFFERS } from '@/fixtures'
import { formatPoints } from '@/lib/format'

const CATEGORIES = ['All', 'Entertainment', 'Financial', 'Shopping', 'Food & Beverage', 'Transport'] as const

export function MarketplacePage() {
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState<string>('All')

  const filtered = useMemo(() => {
    let results = MARKETPLACE_OFFERS
    if (category !== 'All') results = results.filter((o) => o.category === category)
    if (query) {
      const q = query.toLowerCase()
      results = results.filter(
        (o) => o.offerName.toLowerCase().includes(q) || o.partnerName.toLowerCase().includes(q)
      )
    }
    return results
  }, [query, category])

  return (
    <PageContainer>
      <PageHeader
        title="Marketplace"
        description="Browse approved partner offers and import them as tenant rewards"
      />

      <FilterBar>
        <SearchInput
          value={query}
          onChange={setQuery}
          placeholder="Search offers or partners"
          className="w-72"
        />
        <Select value={category} onValueChange={setCategory}>
          <SelectTrigger className="w-48">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {CATEGORIES.map((c) => (
              <SelectItem key={c} value={c}>
                {c === 'All' ? 'All categories' : c}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <div className="ml-auto text-xs text-muted-foreground">
          {filtered.length} offers
        </div>
      </FilterBar>

      {filtered.length === 0 ? (
        <EmptyState
          icon={ShoppingBag}
          title="No offers match your filters"
          description="Try clearing the search or changing the category."
        />
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((offer) => (
            <Card key={offer.id} className="hover:shadow-md transition-shadow">
              <CardContent className="p-5">
                <div className="flex items-start justify-between gap-2 mb-3">
                  <div className="min-w-0">
                    <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide">
                      {offer.partnerName}
                    </p>
                    <h3 className="text-base font-semibold mt-0.5 truncate">{offer.offerName}</h3>
                  </div>
                  <Badge variant="outline" className="text-[10px] shrink-0">
                    {offer.category}
                  </Badge>
                </div>

                <div className="flex items-center gap-1 mb-4">
                  <Star className="size-3.5 fill-warning text-warning" />
                  <span className="text-xs font-medium tabular-nums">{offer.rating}</span>
                  <span className="text-xs text-muted-foreground">· {offer.commission} commission</span>
                </div>

                <div className="flex items-center justify-between pt-3 border-t border-border">
                  <div>
                    <p className="text-xs text-muted-foreground">Points cost</p>
                    <p className="text-lg font-semibold tabular-nums">
                      {formatPoints(offer.pointsCost)} pts
                    </p>
                  </div>
                  <Button
                    size="sm"
                    onClick={() =>
                      toast.success('Offer imported', {
                        description: `${offer.offerName} added to your rewards as Draft`,
                      })
                    }
                  >
                    Import
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </PageContainer>
  )
}
