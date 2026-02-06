import { useState } from 'react'
import { MapPin, Calendar, MessageSquare, Package, User, CheckCircle, XCircle } from 'lucide-react'
import { Modal } from '@/shared/ui/Modal'
import { Button } from '@/shared/ui/Button'
import { Textarea } from '@/shared/ui/Textarea'
import { Avatar } from '@/shared/ui/Avatar'
import { useAcceptExchange, useRejectExchange } from '../api/useExchange'
import type { ExchangeDetail } from '../model/types'

interface ExchangeResponseModalProps {
  isOpen: boolean
  onClose: () => void
  exchange: ExchangeDetail
  onSuccess?: () => void
}

export function ExchangeResponseModal({
  isOpen,
  onClose,
  exchange,
  onSuccess,
}: ExchangeResponseModalProps) {
  const acceptExchange = useAcceptExchange()
  const rejectExchange = useRejectExchange()

  const [showRejectForm, setShowRejectForm] = useState(false)
  const [rejectReason, setRejectReason] = useState('')
  const [error, setError] = useState<string | null>(null)

  const isPending = acceptExchange.isPending || rejectExchange.isPending

  const handleAccept = async () => {
    setError(null)
    try {
      await acceptExchange.mutateAsync(exchange.id)
      onSuccess?.()
      onClose()
    } catch (err: any) {
      setError(err.response?.data?.detail || 'Error al aceptar el intercambio')
    }
  }

  const handleReject = async () => {
    if (!rejectReason.trim()) {
      setError('Por favor indica el motivo del rechazo')
      return
    }

    setError(null)
    try {
      await rejectExchange.mutateAsync({
        exchangeId: exchange.id,
        reason: rejectReason.trim(),
      })
      onSuccess?.()
      onClose()
    } catch (err: any) {
      setError(err.response?.data?.detail || 'Error al rechazar el intercambio')
    }
  }

  const handleClose = () => {
    if (!isPending) {
      setShowRejectForm(false)
      setRejectReason('')
      setError(null)
      onClose()
    }
  }

  const formatDate = (dateString: string | null) => {
    if (!dateString) return null
    const date = new Date(dateString)
    return date.toLocaleDateString('es-EC', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    })
  }

  return (
    <Modal isOpen={isOpen} onClose={handleClose} title="Propuesta de Intercambio" size="md">
      <div className="space-y-6">
        {/* Offer Info */}
        <div className="flex items-start gap-4 p-4 bg-slate-50 rounded-xl">
          {exchange.offer_photo ? (
            <img
              src={exchange.offer_photo}
              alt={exchange.offer_title || 'Oferta'}
              className="w-16 h-16 rounded-lg object-cover flex-shrink-0"
            />
          ) : (
            <div className="w-16 h-16 rounded-lg bg-slate-200 flex items-center justify-center flex-shrink-0">
              <Package className="w-8 h-8 text-slate-400" />
            </div>
          )}
          <div className="flex-1 min-w-0">
            <h3 className="font-semibold text-text-primary truncate">
              {exchange.offer_title || 'Oferta'}
            </h3>
            <p className="text-sm font-medium text-primary mt-1">
              {exchange.credits_amount} creditos
            </p>
          </div>
        </div>

        {/* Buyer Info */}
        <div className="flex items-center gap-3 p-4 border border-border rounded-xl">
          <Avatar
            src={exchange.buyer_photo ?? undefined}
            alt={exchange.buyer_name || 'Comprador'}
            size="md"
          />
          <div className="flex-1">
            <div className="flex items-center gap-2 text-text-secondary text-sm mb-1">
              <User className="w-4 h-4" />
              <span>Propuesta de</span>
            </div>
            <p className="font-medium text-text-primary">
              {exchange.buyer_name || 'Usuario'}
            </p>
          </div>
        </div>

        {/* Exchange Details */}
        <div className="space-y-3">
          {/* Location */}
          {exchange.location_name && (
            <div className="flex items-start gap-3">
              <MapPin className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-sm text-text-secondary">Punto de encuentro</p>
                <p className="font-medium text-text-primary">{exchange.location_name}</p>
              </div>
            </div>
          )}

          {/* Scheduled Date */}
          {exchange.scheduled_at && (
            <div className="flex items-start gap-3">
              <Calendar className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-sm text-text-secondary">Fecha propuesta</p>
                <p className="font-medium text-text-primary">{formatDate(exchange.scheduled_at)}</p>
              </div>
            </div>
          )}
        </div>

        {/* Reject Form */}
        {showRejectForm && (
          <div className="space-y-3 p-4 bg-red-50 border border-red-200 rounded-xl">
            <div className="flex items-center gap-2 text-red-700">
              <MessageSquare className="w-4 h-4" />
              <span className="text-sm font-medium">Motivo del rechazo</span>
            </div>
            <Textarea
              value={rejectReason}
              onChange={(e) => setRejectReason(e.target.value)}
              placeholder="Explica brevemente por que rechazas esta propuesta..."
              rows={3}
              maxLength={300}
              required
            />
          </div>
        )}

        {/* Error */}
        {error && (
          <div className="p-3 bg-red-50 border border-red-200 rounded-lg">
            <p className="text-sm text-red-600">{error}</p>
          </div>
        )}

        {/* Actions */}
        {!showRejectForm ? (
          <div className="flex gap-3 pt-2">
            <Button
              type="button"
              variant="secondary"
              onClick={() => setShowRejectForm(true)}
              disabled={isPending}
              className="flex-1"
            >
              <XCircle className="w-4 h-4 mr-2" />
              Rechazar
            </Button>
            <Button
              type="button"
              onClick={handleAccept}
              disabled={isPending}
              className="flex-1"
            >
              <CheckCircle className="w-4 h-4 mr-2" />
              {acceptExchange.isPending ? 'Aceptando...' : 'Aceptar'}
            </Button>
          </div>
        ) : (
          <div className="flex gap-3 pt-2">
            <Button
              type="button"
              variant="secondary"
              onClick={() => {
                setShowRejectForm(false)
                setRejectReason('')
                setError(null)
              }}
              disabled={isPending}
              className="flex-1"
            >
              Volver
            </Button>
            <Button
              type="button"
              variant="danger"
              onClick={handleReject}
              disabled={isPending}
              className="flex-1"
            >
              {rejectExchange.isPending ? 'Rechazando...' : 'Confirmar Rechazo'}
            </Button>
          </div>
        )}
      </div>
    </Modal>
  )
}
