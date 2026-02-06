import { Card } from '@/shared/ui/Card'
import { Badge } from '@/shared/ui/Badge'
import { Button } from '@/shared/ui/Button'
import { Challenge } from '../model/types'
import { formatDate } from '@/shared/lib/date'
import { Trophy, Calendar, Users } from 'lucide-react'

interface ChallengeCardProps {
  challenge: Challenge
  onEnroll?: () => void
}

const difficultyColors: Record<string, string> = {
  easy: 'bg-green-100 text-green-700',
  medium: 'bg-yellow-100 text-yellow-700',
  hard: 'bg-orange-100 text-orange-700',
  expert: 'bg-red-100 text-red-700',
}

const difficultyLabels: Record<string, string> = {
  easy: 'Fácil',
  medium: 'Medio',
  hard: 'Difícil',
  expert: 'Experto',
}

export function ChallengeCard({ challenge, onEnroll }: ChallengeCardProps) {
  const progress = challenge.progress || 0
  const progressPercent = (progress / challenge.requirement_value) * 100

  return (
    <Card className="hover:shadow-md transition-shadow">
      <div className="flex items-start gap-4">
        <div className="text-4xl">{challenge.icon || '🎯'}</div>
        <div className="flex-1">
          <div className="flex items-start justify-between mb-2">
            <div>
              <h3 className="font-semibold text-text-primary">{challenge.title}</h3>
              <div className="flex items-center gap-2 mt-1">
                <span className={`text-xs px-2 py-0.5 rounded-full ${difficultyColors[challenge.difficulty] || 'bg-slate-100 text-slate-700'}`}>
                  {difficultyLabels[challenge.difficulty] || challenge.difficulty}
                </span>
                <span className="text-xs text-text-secondary flex items-center gap-1">
                  <Users className="w-3 h-3" />
                  {challenge.participants_count} participantes
                </span>
              </div>
            </div>
            <Badge variant="eco" className="ml-2">
              <Trophy className="w-3 h-3 mr-1" />
              {challenge.points_reward} pts
            </Badge>
          </div>

          <p className="text-sm text-text-secondary mb-3">{challenge.description}</p>

          {challenge.is_enrolled && (
            <div className="mb-3">
              <div className="flex items-center justify-between text-xs text-text-secondary mb-1">
                <span>Progreso</span>
                <span>
                  {progress} / {challenge.requirement_value}
                </span>
              </div>
              <div className="h-2 bg-slate-200 rounded-full overflow-hidden">
                <div
                  className="h-full bg-primary transition-all duration-300"
                  style={{ width: `${Math.min(progressPercent, 100)}%` }}
                />
              </div>
            </div>
          )}

          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1 text-xs text-text-secondary">
              <Calendar className="w-3 h-3" />
              <span>Hasta {formatDate(challenge.end_date)}</span>
            </div>

            {!challenge.is_enrolled && !challenge.is_completed && (
              <Button size="sm" onClick={onEnroll}>
                Participar
              </Button>
            )}

            {challenge.is_completed && (
              <Badge variant="success" className="text-xs">
                Completado
              </Badge>
            )}
          </div>
        </div>
      </div>
    </Card>
  )
}
