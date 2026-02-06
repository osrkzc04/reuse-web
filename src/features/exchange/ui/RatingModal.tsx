import { useState } from 'react'
import { Star, Package } from 'lucide-react'
import { Modal } from '@/shared/ui/Modal'
import { Button } from '@/shared/ui/Button'
import { Textarea } from '@/shared/ui/Textarea'
import { Avatar } from '@/shared/ui/Avatar'
import { useRateExchange } from '../api/useExchange'
import type { ExchangeDetail } from '../model/types'

interface RatingModalProps {
  isOpen: boolean
  onClose: () => void
  exchange: ExchangeDetail
  currentUserId: string
  onSuccess?: () => void
}

export function RatingModal({
  isOpen,
  onClose,
  exchange,
  currentUserId,
  onSuccess,
}: RatingModalProps) {
  const rateExchange = useRateExchange()

  const [rating, setRating] = useState(0)
  const [hoveredRating, setHoveredRating] = useState(0)
  const [comment, setComment] = useState('')
  const [error, setError] = useState<string | null>(null)

  const isBuyer = exchange.buyer_id === currentUserId
  const otherUserName = isBuyer ? exchange.seller_name : exchange.buyer_name
  const otherUserPhoto = isBuyer ? exchange.seller_photo : exchange.buyer_photo

  const handleSubmit = async () => {
    if (rating === 0) {
      setError('Por favor selecciona una calificación')
      return
    }

    setError(null)
    try {
      await rateExchange.mutateAsync({
        exchangeId: exchange.id,
        payload: {
          rating,
          comment: comment.trim() || null,
        },
      })
      onSuccess?.()
      handleClose()
    } catch (err: any) {
      setError(err.response?.data?.detail || 'Error al enviar la calificación')
    }
  }

  const handleClose = () => {
    if (!rateExchange.isPending) {
      setRating(0)
      setHoveredRating(0)
      setComment('')
      setError(null)
      onClose()
    }
  }

  const getRatingLabel = (value: number) => {
    switch (value) {
      case 1:
        return 'Muy malo'
      case 2:
        return 'Malo'
      case 3:
        return 'Regular'
      case 4:
        return 'Bueno'
      case 5:
        return 'Excelente'
      default:
        return 'Selecciona una calificación'
    }
  }

  const displayRating = hoveredRating || rating

  return (
    <Modal isOpen={isOpen} onClose={handleClose} title="Calificar Intercambio" size="sm">
      <div className="space-y-6">
        {/* Offer Info */}
        <div className="flex items-start gap-4 p-4 bg-green-50 border border-green-200 rounded-xl">
          {exchange.offer_photo ? (
            <img
              src={exchange.offer_photo}
              alt={exchange.offer_title || 'Oferta'}
              className="w-14 h-14 rounded-lg object-cover flex-shrink-0"
            />
          ) : (
            <div className="w-14 h-14 rounded-lg bg-green-100 flex items-center justify-center flex-shrink-0">
              <Package className="w-6 h-6 text-green-600" />
            </div>
          )}
          <div className="flex-1 min-w-0">
            <p className="text-sm text-green-700 font-medium">Intercambio completado</p>
            <h3 className="font-semibold text-text-primary truncate">
              {exchange.offer_title || 'Oferta'}
            </h3>
          </div>
        </div>

        {/* User to Rate */}
        <div className="text-center">
          <p className="text-sm text-text-secondary mb-3">¿Cómo fue tu experiencia con</p>
          <div className="flex flex-col items-center gap-2">
            <Avatar src={otherUserPhoto ?? undefined} alt={otherUserName || ''} size="lg" />
            <p className="font-semibold text-text-primary text-lg">
              {otherUserName || 'Usuario'}
            </p>
          </div>
        </div>

        {/* Star Rating */}
        <div className="space-y-2">
          <div className="flex justify-center gap-2">
            {[1, 2, 3, 4, 5].map((value) => (
              <button
                key={value}
                type="button"
                onClick={() => setRating(value)}
                onMouseEnter={() => setHoveredRating(value)}
                onMouseLeave={() => setHoveredRating(0)}
                className="p-1 transition-transform hover:scale-110 focus:outline-none"
                disabled={rateExchange.isPending}
              >
                <Star
                  className={`w-10 h-10 transition-colors ${
                    value <= displayRating
                      ? 'fill-amber-400 text-amber-400'
                      : 'text-slate-300'
                  }`}
                />
              </button>
            ))}
          </div>
          <p className="text-center text-sm font-medium text-text-secondary">
            {getRatingLabel(displayRating)}
          </p>
        </div>

        {/* Comment */}
        <Textarea
          label="Comentario (opcional)"
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          placeholder="Comparte tu experiencia con otros usuarios..."
          rows={3}
          maxLength={500}
        />

        {/* Error */}
        {error && (
          <div className="p-3 bg-red-50 border border-red-200 rounded-lg">
            <p className="text-sm text-red-600">{error}</p>
          </div>
        )}

        {/* Actions */}
        <div className="flex gap-3 pt-2">
          <Button
            type="button"
            variant="secondary"
            onClick={handleClose}
            disabled={rateExchange.isPending}
            className="flex-1"
          >
            Cancelar
          </Button>
          <Button
            type="button"
            onClick={handleSubmit}
            disabled={rateExchange.isPending || rating === 0}
            className="flex-1"
          >
            {rateExchange.isPending ? 'Enviando...' : 'Enviar Calificación'}
          </Button>
        </div>
      </div>
    </Modal>
  )
}
