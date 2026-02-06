import { useQuery } from '@tanstack/react-query'
import { apiClient } from '@/shared/api/client'
import { ENDPOINTS } from '@/shared/api/endpoints'
import { QUERY_KEYS } from '@/shared/config/constants'
import { Card } from '@/shared/ui/Card'
import { Avatar } from '@/shared/ui/Avatar'
import { Badge } from '@/shared/ui/Badge'
import { Skeleton } from '@/shared/ui/Skeleton'
import { Trophy } from 'lucide-react'
import { formatPoints } from '@/shared/lib/format'

interface RankingEntry {
  rank: number
  user_id: string
  user_name: string
  user_photo?: string | null
  faculty_id?: number | null
  faculty_name?: string | null
  sustainability_points: number
  level: number
  total_exchanges: number
  badges_count: number
}

interface RankingResponse {
  entries: RankingEntry[]
  total_users: number
  my_rank: number | null
  ranking_type: string
}

export default function RankingPage() {
  const { data: rankingData, isLoading } = useQuery({
    queryKey: [QUERY_KEYS.RANKING],
    queryFn: async () => {
      const { data } = await apiClient.get<RankingResponse>(ENDPOINTS.RANKING_GENERAL)
      return data
    },
  })

  const getPosIcon = (pos: number) => {
    if (pos === 1) return '🥇'
    if (pos === 2) return '🥈'
    if (pos === 3) return '🥉'
    return pos
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <div className="text-center mb-8">
        <Trophy className="w-12 h-12 text-primary mx-auto mb-4" />
        <h1 className="text-3xl font-bold text-text-primary mb-2">Ranking</h1>
        <p className="text-text-secondary">Los usuarios más sostenibles de Reuse</p>
        {rankingData?.my_rank && (
          <Badge variant="info" className="mt-2">
            Tu posición: #{rankingData.my_rank} de {rankingData.total_users}
          </Badge>
        )}
      </div>

      {isLoading && (
        <div className="space-y-3">
          {Array.from({ length: 10 }).map((_, i) => (
            <Skeleton key={i} className="h-16" />
          ))}
        </div>
      )}

      {!isLoading && (!rankingData?.entries || rankingData.entries.length === 0) && (
        <Card className="text-center py-12">
          <Trophy className="w-12 h-12 text-text-secondary mx-auto mb-4" />
          <p className="text-text-secondary">Aún no hay usuarios en el ranking</p>
        </Card>
      )}

      <div className="space-y-3">
        {rankingData?.entries?.map((user) => (
          <Card key={user.user_id} className="p-4">
            <div className="flex items-center gap-4">
              <div className="text-2xl font-bold w-12 text-center">{getPosIcon(user.rank)}</div>
              <Avatar src={user.user_photo ?? undefined} alt={user.user_name} size="md" />
              <div className="flex-1">
                <h3 className="font-semibold text-text-primary">{user.user_name}</h3>
                <div className="flex items-center gap-2 text-sm text-text-secondary">
                  <span>Nivel {user.level}</span>
                  {user.faculty_name && (
                    <>
                      <span>•</span>
                      <span>{user.faculty_name}</span>
                    </>
                  )}
                </div>
              </div>
              <div className="text-right">
                <Badge variant="eco" className="text-lg">
                  {formatPoints(user.sustainability_points)} pts
                </Badge>
                <p className="text-xs text-text-secondary mt-1">
                  {user.total_exchanges} intercambios
                </p>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  )
}
