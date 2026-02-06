import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { apiClient } from '@/shared/api/client'
import { ENDPOINTS } from '@/shared/api/endpoints'
import { QUERY_KEYS } from '@/shared/config/constants'
import { Card } from '@/shared/ui/Card'
import { Button } from '@/shared/ui/Button'
import { Bell, Check, CheckCheck } from 'lucide-react'
import { formatRelativeTime } from '@/shared/lib/date'

interface Notification {
  id: string
  title: string
  message: string
  is_read: boolean
  created_at: string
}

export default function NotificationsPage() {
  const queryClient = useQueryClient()

  const { data: notifications } = useQuery({
    queryKey: [QUERY_KEYS.NOTIFICATIONS],
    queryFn: async () => {
      const { data } = await apiClient.get<Notification[]>(ENDPOINTS.NOTIFICATIONS)
      return data
    },
  })

  // Marcar una notificación como leída
  const markAsReadMutation = useMutation({
    mutationFn: async (id: string) => {
      await apiClient.patch(ENDPOINTS.MARK_READ(id))
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.NOTIFICATIONS] })
    },
  })

  // Marcar todas como leídas
  const markAllAsReadMutation = useMutation({
    mutationFn: async () => {
      await apiClient.post(ENDPOINTS.MARK_ALL_READ)
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.NOTIFICATIONS] })
    },
  })

  const unreadCount = notifications?.filter((n) => !n.is_read).length || 0

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-text-primary">Notificaciones</h1>
          {unreadCount > 0 && (
            <p className="text-sm text-text-secondary mt-1">
              {unreadCount} sin leer
            </p>
          )}
        </div>
        {unreadCount > 0 && (
          <Button
            variant="secondary"
            size="sm"
            onClick={() => markAllAsReadMutation.mutate()}
            disabled={markAllAsReadMutation.isPending}
          >
            <CheckCheck className="w-4 h-4 mr-1" />
            Marcar todas como leídas
          </Button>
        )}
      </div>

      {!notifications || notifications.length === 0 ? (
        <Card className="text-center py-12">
          <Bell className="w-12 h-12 text-text-secondary mx-auto mb-4" />
          <p className="text-text-secondary">No tienes notificaciones</p>
        </Card>
      ) : (
        <div className="space-y-3">
          {notifications.map((notif) => (
            <Card
              key={notif.id}
              className={`p-4 ${!notif.is_read ? 'bg-primary/5 border-l-4 border-l-primary' : ''}`}
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="font-semibold text-text-primary">{notif.title}</h3>
                    {!notif.is_read && (
                      <span className="w-2 h-2 bg-primary rounded-full flex-shrink-0" />
                    )}
                  </div>
                  <p className="text-sm text-text-secondary mb-2">{notif.message}</p>
                  <span className="text-xs text-text-secondary">
                    {formatRelativeTime(notif.created_at)}
                  </span>
                </div>
                {!notif.is_read && (
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => markAsReadMutation.mutate(notif.id)}
                    disabled={markAsReadMutation.isPending}
                    title="Marcar como leída"
                  >
                    <Check className="w-4 h-4" />
                  </Button>
                )}
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  )
}
