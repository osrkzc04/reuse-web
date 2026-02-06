import { useState } from 'react'
import { Card } from '@/shared/ui/Card'
import { Avatar } from '@/shared/ui/Avatar'
import { Badge } from '@/shared/ui/Badge'
import { Button } from '@/shared/ui/Button'
import { Skeleton } from '@/shared/ui/Skeleton'
import {
  History,
  Package,
  CheckCircle,
  XCircle,
  Clock,
  Star,
  RefreshCw,
} from 'lucide-react'
import { formatDate } from '@/shared/lib/date'
import { useAuth } from '@/shared/hooks/useAuth'
import { useNavigate } from 'react-router-dom'
import {
  useExchanges,
  ExchangeResponseModal,
  ExchangeConfirmationModal,
  RatingModal,
  type ExchangeDetail,
} from '@/features/exchange'

const statusConfig: Record<
  string,
  { label: string; variant: 'default' | 'success' | 'eco' | 'warning'; icon: React.ReactNode }
> = {
  pending: { label: 'Pendiente', variant: 'warning', icon: <Clock className="w-3 h-3" /> },
  accepted: { label: 'Aceptado', variant: 'eco', icon: <CheckCircle className="w-3 h-3" /> },
  in_progress: { label: 'En progreso', variant: 'eco', icon: <RefreshCw className="w-3 h-3" /> },
  completed: { label: 'Completado', variant: 'success', icon: <CheckCircle className="w-3 h-3" /> },
  cancelled: { label: 'Cancelado', variant: 'default', icon: <XCircle className="w-3 h-3" /> },
  disputed: { label: 'En disputa', variant: 'warning', icon: <Clock className="w-3 h-3" /> },
}

export default function HistoryPage() {
  const { user } = useAuth()
  const navigate = useNavigate()
  const { data: exchangesData, isLoading, refetch } = useExchanges()

  const [selectedExchange, setSelectedExchange] = useState<ExchangeDetail | null>(null)
  const [showResponseModal, setShowResponseModal] = useState(false)
  const [showConfirmationModal, setShowConfirmationModal] = useState(false)
  const [showRatingModal, setShowRatingModal] = useState(false)

  const exchanges = exchangesData || []

  const handleSuccess = () => {
    refetch()
    setSelectedExchange(null)
  }

  const openResponseModal = (exchange: ExchangeDetail) => {
    setSelectedExchange(exchange)
    setShowResponseModal(true)
  }

  const openConfirmationModal = (exchange: ExchangeDetail) => {
    setSelectedExchange(exchange)
    setShowConfirmationModal(true)
  }

  const openRatingModal = (exchange: ExchangeDetail) => {
    setSelectedExchange(exchange)
    setShowRatingModal(true)
  }

  const renderActions = (exchange: ExchangeDetail) => {
    const isBuyer = exchange.buyer_id === user?.id
    const isSeller = exchange.seller_id === user?.id

    // Pending - seller can accept/reject, buyer can cancel
    if (exchange.status === 'pending') {
      if (isSeller) {
        return (
          <Button size="sm" onClick={() => openResponseModal(exchange)}>
            <CheckCircle className="w-4 h-4 mr-1" />
            Responder
          </Button>
        )
      }
      if (isBuyer) {
        return (
          <span className="text-sm text-text-secondary flex items-center gap-1">
            <Clock className="w-4 h-4" />
            Esperando respuesta
          </span>
        )
      }
    }

    // Accepted or in_progress - both can confirm
    if (exchange.status === 'accepted' || exchange.status === 'in_progress') {
      const userConfirmed = isBuyer ? exchange.buyer_confirmed : exchange.seller_confirmed
      const otherConfirmed = isBuyer ? exchange.seller_confirmed : exchange.buyer_confirmed

      if (!userConfirmed) {
        return (
          <Button size="sm" onClick={() => openConfirmationModal(exchange)}>
            <CheckCircle className="w-4 h-4 mr-1" />
            Confirmar
          </Button>
        )
      }

      return (
        <span className="text-sm text-text-secondary flex items-center gap-1">
          <Clock className="w-4 h-4" />
          {otherConfirmed ? 'Ambos confirmados' : 'Esperando confirmación'}
        </span>
      )
    }

    // Completed - can rate
    if (exchange.status === 'completed') {
      // TODO: Check if already rated
      return (
        <Button size="sm" variant="secondary" onClick={() => openRatingModal(exchange)}>
          <Star className="w-4 h-4 mr-1" />
          Calificar
        </Button>
      )
    }

    return null
  }

  const getOtherUser = (exchange: ExchangeDetail) => {
    const isBuyer = exchange.buyer_id === user?.id
    return {
      name: isBuyer ? exchange.seller_name : exchange.buyer_name,
      photo: isBuyer ? exchange.seller_photo : exchange.buyer_photo,
      role: isBuyer ? 'Vendedor' : 'Comprador',
    }
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-text-primary mb-8">Historial de Intercambios</h1>

      {isLoading && (
        <div className="space-y-3">
          {Array.from({ length: 5 }).map((_, i) => (
            <Skeleton key={i} className="h-28" />
          ))}
        </div>
      )}

      {!isLoading && exchanges.length === 0 && (
        <Card className="text-center py-12">
          <History className="w-12 h-12 text-text-secondary mx-auto mb-4" />
          <p className="text-text-secondary mb-4">Aún no has realizado intercambios</p>
          <Button onClick={() => navigate('/app/feed')}>Explorar ofertas</Button>
        </Card>
      )}

      <div className="space-y-3">
        {exchanges.map((exchange) => {
          const otherUser = getOtherUser(exchange)
          const status = statusConfig[exchange.status] || statusConfig.pending

          return (
            <Card key={exchange.id} className="p-4">
              <div className="flex items-start gap-4">
                {/* Offer Image */}
                {exchange.offer_photo ? (
                  <img
                    src={exchange.offer_photo}
                    alt={exchange.offer_title || ''}
                    className="w-16 h-16 rounded-lg object-cover flex-shrink-0"
                  />
                ) : (
                  <div className="w-16 h-16 rounded-lg bg-slate-100 flex items-center justify-center flex-shrink-0">
                    <Package className="w-8 h-8 text-slate-400" />
                  </div>
                )}

                {/* Info */}
                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold text-text-primary mb-1 truncate">
                    {exchange.offer_title || 'Oferta'}
                  </h3>
                  <div className="flex items-center gap-2 mb-2">
                    <Avatar src={otherUser.photo ?? undefined} alt={otherUser.name || ''} size="sm" />
                    <div>
                      <span className="text-sm text-text-primary">{otherUser.name || 'Usuario'}</span>
                      <span className="text-xs text-text-secondary ml-1">({otherUser.role})</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 text-xs text-text-secondary">
                    <span>{formatDate(exchange.created_at)}</span>
                    {exchange.location_name && (
                      <span className="flex items-center gap-1">
                        📍 {exchange.location_name}
                      </span>
                    )}
                  </div>
                </div>

                {/* Status & Actions */}
                <div className="flex flex-col items-end gap-2">
                  <Badge variant={status.variant} className="flex items-center gap-1">
                    {status.icon}
                    {status.label}
                  </Badge>
                  <Badge variant="eco">{exchange.credits_amount} créditos</Badge>
                  <div className="mt-1">{renderActions(exchange)}</div>
                </div>
              </div>
            </Card>
          )
        })}
      </div>

      {/* Modals */}
      {selectedExchange && (
        <>
          <ExchangeResponseModal
            isOpen={showResponseModal}
            onClose={() => {
              setShowResponseModal(false)
              setSelectedExchange(null)
            }}
            exchange={selectedExchange}
            onSuccess={handleSuccess}
          />

          <ExchangeConfirmationModal
            isOpen={showConfirmationModal}
            onClose={() => {
              setShowConfirmationModal(false)
              setSelectedExchange(null)
            }}
            exchange={selectedExchange}
            currentUserId={user?.id || ''}
            onSuccess={handleSuccess}
          />

          <RatingModal
            isOpen={showRatingModal}
            onClose={() => {
              setShowRatingModal(false)
              setSelectedExchange(null)
            }}
            exchange={selectedExchange}
            currentUserId={user?.id || ''}
            onSuccess={handleSuccess}
          />
        </>
      )}
    </div>
  )
}
