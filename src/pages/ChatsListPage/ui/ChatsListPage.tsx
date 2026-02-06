import { useConversations } from '@/entities/message/api/getMessages'
import { Card } from '@/shared/ui/Card'
import { Avatar } from '@/shared/ui/Avatar'
import { Badge } from '@/shared/ui/Badge'
import { Skeleton } from '@/shared/ui/Skeleton'
import { formatRelativeTime } from '@/shared/lib/date'
import { useNavigate } from 'react-router-dom'
import { MessageCircle } from 'lucide-react'

export default function ChatsListPage() {
  const navigate = useNavigate()
  const { data: conversations, isLoading } = useConversations()

  if (isLoading) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-8 space-y-4">
        {Array.from({ length: 5 }).map((_, i) => (
          <Skeleton key={i} className="h-20" />
        ))}
      </div>
    )
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-text-primary mb-8">Mensajes</h1>

      {conversations && conversations.length === 0 && (
        <Card className="text-center py-12">
          <MessageCircle className="w-12 h-12 text-text-secondary mx-auto mb-4" />
          <p className="text-text-secondary">No tienes conversaciones activas</p>
        </Card>
      )}

      <div className="space-y-3">
        {conversations?.map((conv) => (
          <Card
            key={conv.id}
            className="p-4 hover:shadow-md transition-shadow cursor-pointer"
            onClick={() => navigate(`/app/chat/${conv.id}`)}
          >
            <div className="flex items-center gap-4">
              <Avatar src={conv.other_user_photo ?? undefined} alt={conv.other_user_name || ''} size="lg" />
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between mb-1">
                  <h3 className="font-semibold text-text-primary truncate">{conv.other_user_name || 'Usuario'}</h3>
                  {conv.unread_count > 0 && (
                    <Badge variant="info" className="ml-2">
                      {conv.unread_count}
                    </Badge>
                  )}
                </div>
                <p className="text-sm text-text-secondary truncate mb-1">{conv.offer_title || 'Oferta'}</p>
                {conv.last_message && (
                  <p className="text-xs text-text-secondary truncate">{conv.last_message}</p>
                )}
              </div>
              {conv.last_message_at && (
                <span className="text-xs text-text-secondary flex-shrink-0">
                  {formatRelativeTime(conv.last_message_at)}
                </span>
              )}
            </div>
          </Card>
        ))}
      </div>
    </div>
  )
}
