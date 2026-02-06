import { useParams, useNavigate } from 'react-router-dom'
import { useMessages, useConversation } from '@/entities/message/api/getMessages'
import { Card } from '@/shared/ui/Card'
import { Avatar } from '@/shared/ui/Avatar'
import { Input } from '@/shared/ui/Input'
import { Button } from '@/shared/ui/Button'
import { Spinner } from '@/shared/ui/Spinner'
import { Badge } from '@/shared/ui/Badge'
import { Send, ArrowLeft, Package, RefreshCw, CheckCircle, Clock } from 'lucide-react'
import { useState } from 'react'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { apiClient } from '@/shared/api/client'
import { ENDPOINTS } from '@/shared/api/endpoints'
import { QUERY_KEYS } from '@/shared/config/constants'
import { useAuth } from '@/shared/hooks/useAuth'
import { formatTime } from '@/shared/lib/date'
import {
  ExchangeProposalModal,
  ExchangeResponseModal,
  ExchangeConfirmationModal,
  useExchanges,
  type ExchangeDetail,
} from '@/features/exchange'

export default function ChatPage() {
  const { chatId } = useParams<{ chatId: string }>()
  const navigate = useNavigate()
  const { user } = useAuth()
  const queryClient = useQueryClient()
  const [message, setMessage] = useState('')

  // Modals state
  const [showProposalModal, setShowProposalModal] = useState(false)
  const [showResponseModal, setShowResponseModal] = useState(false)
  const [showConfirmationModal, setShowConfirmationModal] = useState(false)

  const { data: conversation, isLoading: isLoadingConversation } = useConversation(chatId)
  const { data: messages, isLoading: isLoadingMessages } = useMessages(chatId!)

  // Get exchanges for this offer
  const { data: exchangesData, refetch: refetchExchanges } = useExchanges()

  // Buscar intercambio activo (pendiente, aceptado o en progreso)
  const activeExchange = exchangesData?.find(
    (ex) => ex.offer_id === conversation?.offer_id && ex.status !== 'cancelled' && ex.status !== 'completed'
  ) as ExchangeDetail | undefined

  // Verificar si ya existe un intercambio completado para esta oferta
  const hasCompletedExchange = exchangesData?.some(
    (ex) => ex.offer_id === conversation?.offer_id && ex.status === 'completed'
  )

  const sendMutation = useMutation({
    mutationFn: async (content: string) => {
      await apiClient.post(ENDPOINTS.SEND_MESSAGE(chatId!), { content })
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.MESSAGES, chatId] })
      setMessage('')
    },
  })

  const handleSend = () => {
    if (!message.trim()) return
    sendMutation.mutate(message)
  }

  const handleExchangeSuccess = () => {
    refetchExchanges()
  }

  const isLoading = isLoadingConversation || isLoadingMessages

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Spinner size="lg" />
      </div>
    )
  }

  if (!conversation) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-12 text-center">
        <p className="text-state-error mb-4">Conversación no encontrada</p>
        <Button onClick={() => navigate('/app/chats')}>Volver a chats</Button>
      </div>
    )
  }

  // Determine if current user is buyer or seller for the active exchange
  const isBuyer = activeExchange?.buyer_id === user?.id
  const isSeller = activeExchange?.seller_id === user?.id
  // Solo puede proponer si: no hay intercambio activo, no hay intercambio completado, y no es el dueño
  const canPropose = !activeExchange && !hasCompletedExchange && conversation.other_user_id !== user?.id

  // Status badge for exchange
  const getExchangeStatusBadge = () => {
    // Mostrar badge de completado si existe intercambio completado
    if (hasCompletedExchange && !activeExchange) {
      return (
        <Badge variant="success" className="flex items-center gap-1">
          <CheckCircle className="w-3 h-3" />
          Intercambio completado
        </Badge>
      )
    }

    if (!activeExchange) return null

    const statusConfig: Record<string, { label: string; variant: 'default' | 'success' | 'eco'; icon: React.ReactNode }> = {
      pending: { label: 'Propuesta pendiente', variant: 'default', icon: <Clock className="w-3 h-3" /> },
      accepted: { label: 'Aceptado', variant: 'eco', icon: <CheckCircle className="w-3 h-3" /> },
      in_progress: { label: 'En progreso', variant: 'eco', icon: <RefreshCw className="w-3 h-3" /> },
    }

    const config = statusConfig[activeExchange.status]
    if (!config) return null

    return (
      <Badge variant={config.variant} className="flex items-center gap-1">
        {config.icon}
        {config.label}
      </Badge>
    )
  }

  // Determine which action button to show
  const renderExchangeAction = () => {
    if (!activeExchange) {
      if (canPropose) {
        return (
          <Button size="sm" onClick={() => setShowProposalModal(true)}>
            <RefreshCw className="w-4 h-4 mr-1" />
            Proponer Intercambio
          </Button>
        )
      }
      return null
    }

    // Pending - seller can accept/reject
    if (activeExchange.status === 'pending' && isSeller) {
      return (
        <Button size="sm" onClick={() => setShowResponseModal(true)}>
          <CheckCircle className="w-4 h-4 mr-1" />
          Responder
        </Button>
      )
    }

    // Accepted or in_progress - both can confirm
    if ((activeExchange.status === 'accepted' || activeExchange.status === 'in_progress')) {
      const userConfirmed = isBuyer ? activeExchange.buyer_confirmed : activeExchange.seller_confirmed
      return (
        <Button size="sm" onClick={() => setShowConfirmationModal(true)}>
          {userConfirmed ? (
            <>
              <Clock className="w-4 h-4 mr-1" />
              Esperando...
            </>
          ) : (
            <>
              <CheckCircle className="w-4 h-4 mr-1" />
              Confirmar
            </>
          )}
        </Button>
      )
    }

    return null
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <Card className="h-[75vh] flex flex-col">
        {/* Header */}
        <div className="border-b border-border p-4">
          <div className="flex items-center gap-3">
            <Button variant="ghost" size="sm" onClick={() => navigate('/app/messages')}>
              <ArrowLeft className="w-4 h-4" />
            </Button>

            {/* Offer Info */}
            <div className="flex items-center gap-3 flex-1 min-w-0">
              {conversation.offer_photo ? (
                <img
                  src={conversation.offer_photo}
                  alt={conversation.offer_title || ''}
                  className="w-10 h-10 rounded-lg object-cover flex-shrink-0"
                />
              ) : (
                <div className="w-10 h-10 rounded-lg bg-slate-100 flex items-center justify-center flex-shrink-0">
                  <Package className="w-5 h-5 text-slate-400" />
                </div>
              )}
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <p className="font-medium text-text-primary truncate">
                    {conversation.offer_title || 'Oferta'}
                  </p>
                  {getExchangeStatusBadge()}
                </div>
                <p className="text-sm text-text-secondary truncate">
                  Con {conversation.other_user_name || 'Usuario'}
                </p>
              </div>
            </div>

            {/* Exchange Action */}
            {renderExchangeAction()}
          </div>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {messages?.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center">
              <RefreshCw className="w-12 h-12 text-slate-300 mb-3" />
              <p className="text-text-secondary">
                Inicia la conversación para coordinar el intercambio
              </p>
            </div>
          ) : (
            messages?.map((msg) => {
              const isOwn = msg.from_user_id === user?.id
              return (
                <div key={msg.id} className={`flex gap-3 ${isOwn ? 'flex-row-reverse' : ''}`}>
                  <Avatar src={msg.from_user_photo ?? undefined} alt={msg.from_user_name || ''} size="sm" />
                  <div className={`flex-1 ${isOwn ? 'items-end' : 'items-start'} flex flex-col`}>
                    <div
                      className={`px-4 py-2 rounded-2xl max-w-[70%] ${
                        isOwn ? 'bg-primary text-white' : 'bg-slate-100 text-text-primary'
                      }`}
                    >
                      <p className="text-sm">{msg.content}</p>
                    </div>
                    <span className="text-xs text-text-secondary mt-1">{formatTime(msg.created_at)}</span>
                  </div>
                </div>
              )
            })
          )}
        </div>

        {/* Message Input */}
        <div className="border-t border-border p-4">
          <div className="flex gap-2">
            <Input
              placeholder="Escribe un mensaje..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSend()}
            />
            <Button onClick={handleSend} disabled={!message.trim() || sendMutation.isPending}>
              <Send className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </Card>

      {/* Exchange Modals */}
      {conversation && (
        <ExchangeProposalModal
          isOpen={showProposalModal}
          onClose={() => setShowProposalModal(false)}
          offer={{
            id: conversation.offer_id,
            title: conversation.offer_title || 'Oferta',
            credits_value: 0, // Will be fetched from offer detail in real implementation
            photo: conversation.offer_photo,
            owner_name: conversation.other_user_name || undefined,
          }}
          onSuccess={handleExchangeSuccess}
        />
      )}

      {activeExchange && (
        <>
          <ExchangeResponseModal
            isOpen={showResponseModal}
            onClose={() => setShowResponseModal(false)}
            exchange={activeExchange}
            onSuccess={handleExchangeSuccess}
          />

          <ExchangeConfirmationModal
            isOpen={showConfirmationModal}
            onClose={() => setShowConfirmationModal(false)}
            exchange={activeExchange}
            currentUserId={user?.id || ''}
            onSuccess={handleExchangeSuccess}
          />
        </>
      )}
    </div>
  )
}
