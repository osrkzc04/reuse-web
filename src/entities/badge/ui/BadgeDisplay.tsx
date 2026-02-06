import { Card } from '@/shared/ui/Card'
import { Badge } from '../model/types'
import { Lock } from 'lucide-react'
import { cn } from '@/shared/lib/cn'

interface BadgeDisplayProps {
  badge: Badge
}

const rarityColors = {
  common: 'from-slate-400 to-slate-600',
  rare: 'from-blue-400 to-blue-600',
  epic: 'from-purple-400 to-purple-600',
  legendary: 'from-amber-400 to-amber-600',
}

const rarityLabels = {
  common: 'Común',
  rare: 'Raro',
  epic: 'Épico',
  legendary: 'Legendario',
}

export function BadgeDisplay({ badge }: BadgeDisplayProps) {
  return (
    <Card
      className={cn(
        'relative overflow-hidden transition-all duration-300',
        badge.is_unlocked ? 'hover:shadow-lg hover:-translate-y-1' : 'opacity-60'
      )}
    >
      {!badge.is_unlocked && (
        <div className="absolute inset-0 bg-black/30 backdrop-blur-sm flex items-center justify-center z-10">
          <Lock className="w-8 h-8 text-white" />
        </div>
      )}

      <div className={cn('absolute inset-0 opacity-10 bg-gradient-to-br', rarityColors[badge.rarity])} />

      <div className="relative z-0">
        <div className="text-6xl text-center mb-4">{badge.icon}</div>

        <h3 className="font-bold text-text-primary text-center mb-2">{badge.name}</h3>

        <p className="text-sm text-text-secondary text-center mb-3">{badge.description}</p>

        <div className="flex items-center justify-center gap-2">
          <span
            className={cn(
              'text-xs font-semibold px-2 py-1 rounded-full bg-gradient-to-r text-white',
              rarityColors[badge.rarity]
            )}
          >
            {rarityLabels[badge.rarity]}
          </span>

          {badge.is_unlocked && badge.unlocked_at && (
            <span className="text-xs text-text-secondary">
              Desbloqueado: {new Date(badge.unlocked_at).toLocaleDateString()}
            </span>
          )}
        </div>

        {!badge.is_unlocked && badge.points_required && (
          <div className="mt-3 text-center text-xs text-text-secondary">
            Requiere {badge.points_required} puntos
          </div>
        )}
      </div>
    </Card>
  )
}
