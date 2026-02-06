import { useChallenges } from '@/entities/challenge/api/getChallenges'
import { ChallengeCard } from '@/entities/challenge/ui/ChallengeCard'
import { Skeleton } from '@/shared/ui/Skeleton'
import { Target } from 'lucide-react'

export default function ChallengesPage() {
  const { data: challenges, isLoading } = useChallenges()

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <div className="text-center mb-8">
        <Target className="w-12 h-12 text-primary mx-auto mb-4" />
        <h1 className="text-3xl font-bold text-text-primary mb-2">Retos</h1>
        <p className="text-text-secondary">Completa retos y gana puntos extra</p>
      </div>

      {isLoading && (
        <div className="space-y-4">
          {Array.from({ length: 3 }).map((_, i) => (
            <Skeleton key={i} className="h-32" />
          ))}
        </div>
      )}

      <div className="space-y-4">
        {challenges?.map((challenge) => (
          <ChallengeCard key={challenge.id} challenge={challenge} />
        ))}
      </div>
    </div>
  )
}
