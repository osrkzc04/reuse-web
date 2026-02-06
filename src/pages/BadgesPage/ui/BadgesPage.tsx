import { useBadgesCatalog, useMyBadges } from '@/entities/badge/api/getBadges'
import { BadgeDisplay } from '@/entities/badge/ui/BadgeDisplay'
import { Skeleton } from '@/shared/ui/Skeleton'
import { Tabs } from '@/shared/ui/Tabs'
import { Trophy } from 'lucide-react'

export default function BadgesPage() {
  const { data: myBadges, isLoading: loadingMy } = useMyBadges()
  const { data: catalog, isLoading: loadingCatalog } = useBadgesCatalog()

  const tabs = [
    {
      id: 'my-badges',
      label: 'Mis insignias',
      content: loadingMy ? (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <Skeleton key={i} className="h-48" />
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {myBadges?.filter((b) => b.is_unlocked).map((badge) => (
            <BadgeDisplay key={badge.id} badge={badge} />
          ))}
        </div>
      ),
    },
    {
      id: 'catalog',
      label: 'Todas',
      content: loadingCatalog ? (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {Array.from({ length: 8 }).map((_, i) => (
            <Skeleton key={i} className="h-48" />
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {catalog?.map((badge) => (
            <BadgeDisplay key={badge.id} badge={badge} />
          ))}
        </div>
      ),
    },
  ]

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <div className="text-center mb-8">
        <Trophy className="w-12 h-12 text-primary mx-auto mb-4" />
        <h1 className="text-3xl font-bold text-text-primary mb-2">Insignias</h1>
        <p className="text-text-secondary">Colecciona insignias completando intercambios y retos</p>
      </div>

      <Tabs tabs={tabs} defaultTab="my-badges" />
    </div>
  )
}
