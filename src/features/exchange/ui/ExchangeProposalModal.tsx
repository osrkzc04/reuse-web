import { useState } from 'react'
import { MapPin, Calendar, MessageSquare, Package } from 'lucide-react'
import { Modal } from '@/shared/ui/Modal'
import { Button } from '@/shared/ui/Button'
import { Select } from '@/shared/ui/Select'
import { Input } from '@/shared/ui/Input'
import { Textarea } from '@/shared/ui/Textarea'
import { useLocations } from '@/shared/api/catalogs'
import { useCreateExchange } from '../api/useExchange'

interface OfferInfo {
  id: string
  title: string
  credits_value: number
  photo?: string | null
  owner_name?: string
}

interface ExchangeProposalModalProps {
  isOpen: boolean
  onClose: () => void
  offer: OfferInfo
  onSuccess?: () => void
}

export function ExchangeProposalModal({
  isOpen,
  onClose,
  offer,
  onSuccess,
}: ExchangeProposalModalProps) {
  const { data: locations = [], isLoading: isLoadingLocations } = useLocations()
  const createExchange = useCreateExchange()

  const [locationId, setLocationId] = useState<string>('')
  const [scheduledDate, setScheduledDate] = useState('')
  const [scheduledTime, setScheduledTime] = useState('')
  const [notes, setNotes] = useState('')
  const [error, setError] = useState<string | null>(null)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)

    if (!locationId) {
      setError('Selecciona un punto de encuentro')
      return
    }

    // Construir fecha/hora si se proporcionaron
    let scheduledAt: string | null = null
    if (scheduledDate && scheduledTime) {
      scheduledAt = new Date(`${scheduledDate}T${scheduledTime}`).toISOString()
    } else if (scheduledDate) {
      scheduledAt = new Date(`${scheduledDate}T12:00:00`).toISOString()
    }

    try {
      await createExchange.mutateAsync({
        offer_id: offer.id,
        location_id: parseInt(locationId),
        scheduled_at: scheduledAt,
        notes: notes || null,
      })

      // Reset form
      setLocationId('')
      setScheduledDate('')
      setScheduledTime('')
      setNotes('')

      onSuccess?.()
      onClose()
    } catch (err: any) {
      setError(err.response?.data?.detail || 'Error al proponer el intercambio')
    }
  }

  const handleClose = () => {
    if (!createExchange.isPending) {
      setError(null)
      onClose()
    }
  }

  // Obtener fecha minima (hoy)
  const today = new Date().toISOString().split('T')[0]

  const locationOptions = [
    { value: '', label: 'Selecciona un lugar...' },
    ...locations
      .filter((loc) => loc.is_active)
      .map((loc) => ({
        value: loc.id,
        label: loc.name,
      })),
  ]

  return (
    <Modal isOpen={isOpen} onClose={handleClose} title="Proponer Intercambio" size="md">
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Offer Info */}
        <div className="flex items-start gap-4 p-4 bg-slate-50 rounded-xl">
          {offer.photo ? (
            <img
              src={offer.photo}
              alt={offer.title}
              className="w-16 h-16 rounded-lg object-cover flex-shrink-0"
            />
          ) : (
            <div className="w-16 h-16 rounded-lg bg-slate-200 flex items-center justify-center flex-shrink-0">
              <Package className="w-8 h-8 text-slate-400" />
            </div>
          )}
          <div className="flex-1 min-w-0">
            <h3 className="font-semibold text-text-primary truncate">{offer.title}</h3>
            {offer.owner_name && (
              <p className="text-sm text-text-secondary">de {offer.owner_name}</p>
            )}
            <p className="text-sm font-medium text-primary mt-1">
              {offer.credits_value} creditos
            </p>
          </div>
        </div>

        {/* Location */}
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-text-secondary mb-2">
            <MapPin className="w-4 h-4" />
            <span className="text-sm font-medium">Punto de encuentro</span>
          </div>
          <Select
            options={locationOptions}
            value={locationId}
            onChange={(e) => setLocationId(e.target.value)}
            required
            disabled={isLoadingLocations}
          />
        </div>

        {/* Date & Time */}
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-text-secondary mb-2">
            <Calendar className="w-4 h-4" />
            <span className="text-sm font-medium">Fecha y hora propuesta (opcional)</span>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <Input
              type="date"
              value={scheduledDate}
              onChange={(e) => setScheduledDate(e.target.value)}
              min={today}
              placeholder="Fecha"
            />
            <Input
              type="time"
              value={scheduledTime}
              onChange={(e) => setScheduledTime(e.target.value)}
              placeholder="Hora"
            />
          </div>
        </div>

        {/* Notes */}
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-text-secondary mb-2">
            <MessageSquare className="w-4 h-4" />
            <span className="text-sm font-medium">Mensaje (opcional)</span>
          </div>
          <Textarea
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="Agrega un mensaje para el vendedor..."
            rows={3}
            maxLength={500}
          />
        </div>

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
            disabled={createExchange.isPending}
            className="flex-1"
          >
            Cancelar
          </Button>
          <Button
            type="submit"
            disabled={createExchange.isPending}
            className="flex-1"
          >
            {createExchange.isPending ? 'Enviando...' : 'Proponer Intercambio'}
          </Button>
        </div>
      </form>
    </Modal>
  )
}
