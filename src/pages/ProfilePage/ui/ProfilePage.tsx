import { useParams } from 'react-router-dom'
import { useAuth } from '@/shared/hooks/useAuth'
import { Card } from '@/shared/ui/Card'
import { Avatar } from '@/shared/ui/Avatar'
import { Badge } from '@/shared/ui/Badge'
import { Trophy, Package, Repeat } from 'lucide-react'

export default function ProfilePage() {
  const { userId } = useParams()
  const { user } = useAuth()

  const isOwnProfile = !userId || userId === user?.id
  const profileUser = isOwnProfile ? user : null

  if (!profileUser) return null

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <Card className="mb-6">
        <div className="flex items-start gap-6">
          <Avatar src={profileUser.avatar_url} alt={profileUser.full_name} size="lg" />
          <div className="flex-1">
            <h1 className="text-2xl font-bold text-text-primary mb-2">{profileUser.full_name}</h1>
            <p className="text-text-secondary mb-4">{profileUser.email}</p>
            <div className="flex gap-2">
              <Badge variant="eco" className="text-base">
                <Trophy className="w-4 h-4 mr-1" />
                {profileUser.sustainability_points} pts
              </Badge>
              <Badge variant="info" className="text-base">
                Nivel {profileUser.level}
              </Badge>
            </div>
          </div>
        </div>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="text-center">
          <Package className="w-8 h-8 text-primary mx-auto mb-2" />
          <div className="text-2xl font-bold text-text-primary mb-1">0</div>
          <div className="text-sm text-text-secondary">Objetos activos</div>
        </Card>

        <Card className="text-center">
          <Repeat className="w-8 h-8 text-primary mx-auto mb-2" />
          <div className="text-2xl font-bold text-text-primary mb-1">0</div>
          <div className="text-sm text-text-secondary">Intercambios</div>
        </Card>

        <Card className="text-center">
          <Trophy className="w-8 h-8 text-primary mx-auto mb-2" />
          <div className="text-2xl font-bold text-text-primary mb-1">0</div>
          <div className="text-sm text-text-secondary">Insignias</div>
        </Card>
      </div>
    </div>
  )
}
