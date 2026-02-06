import { useState } from 'react'
import { CheckCircle, Clock, Package, User, XCircle, AlertCircle } from 'lucide-react'
import { Modal } from '@/shared/ui/Modal'
import { Button } from '@/shared/ui/Button'
import { Textarea } from '@/shared/ui/Textarea'
import { Avatar } from '@/shared/ui/Avatar'
import { useConfirmExchange, useCancelExchange } from '../api/useExchange'
import type { ExchangeDetail } from '../model/types'

interface ExchangeConfirmationModalProps {
  isOpen: boolean
  onClose: () => void
  exchange: ExchangeDetail
  currentUserId: string
  onSuccess?: () => void
}

export function ExchangeConfirmationModal({
  isOpen,
  onClose,
  exchange,
  currentUserId,
  onSuccess,
}: ExchangeConfirmationModalProps) {
  const confirmExchange = useConfirmExchange()
  const cancelExchange = useCancelExchange()

  const [notes, setNotes] = useState('')
  const [showCancelForm, setShowCancelForm] = useState(false)
  const [cancelReason, setCancelReason] = useState('')
  const [error, setError] = useState<string | null>(null)

  const isPending = confirmExchange.isPending || cancelExchange.isPending

  const isBuyer = exchange.buyer_id === currentUserId

  const currentUserConfirmed = isBuyer ? exchange.buyer_confirmed : exchange.seller_confirmed
  const otherUserConfirmed = isBuyer ? exchange.seller_confirmed : exchange.buyer_confirmed

  const otherUserName = isBuyer ? exchange.seller_name : exchange.buyer_name
  const otherUserPhoto = isBuyer ? exchange.seller_photo : exchange.buyer_photo

  const handleConfirm = async () => {
    setError(null)
    try {
      await confirmExchange.mutateAsync({
        exchangeId: exchange.id,
        payload: notes ? { notes } : undefined,
      })
      onSuccess?.()
      onClose()
    } catch (err: any) {
      setError(err.response?.data?.detail || 'Error al confirmar el intercambio')
    }
  }

  const handleCancel = async () => {
    if (!cancelReason.trim()) {
      setError('Por favor indica el motivo de la cancelación')
      return
    }

    setError(null)
    try {
      await cancelExchange.mutateAsync({
        exchangeId: exchange.id,
        payload: { cancellation_reason: cancelReason.trim() },
      })
      onSuccess?.()
      onClose()
    } catch (err: any) {
      setError(err.response?.data?.detail || 'Error al cancelar el intercambio')
    }
  }

  const handleClose = () => {
    if (!isPending) {
      setNotes('')
      setShowCancelForm(false)
      setCancelReason('')
      setError(null)
      onClose()
    }
  }

  return (
    <Modal isOpen={isOpen} onClose={handleClose} title="Confirmar Intercambio" size="md">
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

        {/* Confirmation Status */}
        <div className="space-y-3">
          <h4 className="font-medium text-text-primary flex items-center gap-2">
            <AlertCircle className="w-4 h-4 text-amber-500" />
            Estado de confirmación
          </h4>

          <div className="space-y-2">
            {/* Current User Status */}
            <div className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
              <div className="flex items-center gap-2">
                <User className="w-4 h-4 text-text-secondary" />
                <span className="text-sm text-text-primary">Tu confirmación</span>
              </div>
              {currentUserConfirmed ? (
                <span className="flex items-center gap-1 text-sm text-green-600">
                  <CheckCircle className="w-4 h-4" />
                  Confirmado
                </span>
              ) : (
                <span className="flex items-center gap-1 text-sm text-amber-600">
                  <Clock className="w-4 h-4" />
                  Pendiente
                </span>
              )}
            </div>

            {/* Other User Status */}
            <div className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
              <div className="flex items-center gap-2">
                <Avatar src={otherUserPhoto ?? undefined} alt={otherUserName || ''} size="sm" />
                <span className="text-sm text-text-primary">{otherUserName || 'Otro usuario'}</span>
              </div>
              {otherUserConfirmed ? (
                <span className="flex items-center gap-1 text-sm text-green-600">
                  <CheckCircle className="w-4 h-4" />
                  Confirmado
                </span>
              ) : (
                <span className="flex items-center gap-1 text-sm text-amber-600">
                  <Clock className="w-4 h-4" />
                  Pendiente
                </span>
              )}
            </div>
          </div>

          {/* Info message */}
          <p className="text-xs text-text-secondary bg-blue-50 p-3 rounded-lg">
            El intercambio se completará cuando ambas partes confirmen. Al completarse,
            se transferirán {exchange.credits_amount} créditos y ambos recibirán puntos de sostenibilidad.
          </p>
        </div>

        {/* Already confirmed message */}
        {currentUserConfirmed && (
          <div className="p-4 bg-green-50 border border-green-200 rounded-xl">
            <div className="flex items-center gap-2 text-green-700">
              <CheckCircle className="w-5 h-5" />
              <span className="font-medium">Ya has confirmado este intercambio</span>
            </div>
            <p className="text-sm text-green-600 mt-1">
              Esperando la confirmación de {otherUserName || 'la otra parte'}.
            </p>
          </div>
        )}

        {/* Confirmation Form (only if not confirmed) */}
        {!currentUserConfirmed && !showCancelForm && (
          <div className="space-y-3">
            <Textarea
              label="Notas (opcional)"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Agregar comentarios sobre el intercambio..."
              rows={2}
              maxLength={300}
            />
          </div>
        )}

        {/* Cancel Form */}
        {showCancelForm && (
          <div className="space-y-3 p-4 bg-red-50 border border-red-200 rounded-xl">
            <div className="flex items-center gap-2 text-red-700">
              <XCircle className="w-4 h-4" />
              <span className="text-sm font-medium">¿Por qué deseas cancelar?</span>
            </div>
            <Textarea
              value={cancelReason}
              onChange={(e) => setCancelReason(e.target.value)}
              placeholder="Explica brevemente el motivo de la cancelación..."
              rows={3}
              maxLength={300}
              required
            />
            <p className="text-xs text-red-600">
              Al cancelar, la oferta volverá a estar disponible para otros usuarios.
            </p>
          </div>
        )}

        {/* Error */}
        {error && (
          <div className="p-3 bg-red-50 border border-red-200 rounded-lg">
            <p className="text-sm text-red-600">{error}</p>
          </div>
        )}

        {/* Actions */}
        {!currentUserConfirmed ? (
          !showCancelForm ? (
            <div className="flex gap-3 pt-2">
              <Button
                type="button"
                variant="secondary"
                onClick={() => setShowCancelForm(true)}
                disabled={isPending}
                className="flex-1"
              >
                <XCircle className="w-4 h-4 mr-2" />
                Cancelar Intercambio
              </Button>
              <Button
                type="button"
                onClick={handleConfirm}
                disabled={isPending}
                className="flex-1"
              >
                <CheckCircle className="w-4 h-4 mr-2" />
                {confirmExchange.isPending ? 'Confirmando...' : 'Confirmar'}
              </Button>
            </div>
          ) : (
            <div className="flex gap-3 pt-2">
              <Button
                type="button"
                variant="secondary"
                onClick={() => {
                  setShowCancelForm(false)
                  setCancelReason('')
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
                onClick={handleCancel}
                disabled={isPending}
                className="flex-1"
              >
                {cancelExchange.isPending ? 'Cancelando...' : 'Confirmar Cancelación'}
              </Button>
            </div>
          )
        ) : (
          <div className="flex gap-3 pt-2">
            <Button
              type="button"
              variant="secondary"
              onClick={handleClose}
              className="flex-1"
            >
              Cerrar
            </Button>
          </div>
        )}
      </div>
    </Modal>
  )
}
