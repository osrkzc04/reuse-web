import { useParams, useNavigate } from 'react-router-dom'
import { useOfferById } from '@/entities/offer/api/getOfferById'
import { Button } from '@/shared/ui/Button'
import { Badge } from '@/shared/ui/Badge'
import { Avatar } from '@/shared/ui/Avatar'
import { Spinner } from '@/shared/ui/Spinner'
import { Card } from '@/shared/ui/Card'
import { Modal } from '@/shared/ui/Modal'
import { ArrowLeft, MapPin, Heart, MessageCircle, Calendar, Trash2, AlertTriangle } from 'lucide-react'
import { formatDate } from '@/shared/lib/date'
import { CONDITIONS } from '@/shared/config/constants'
import { useCategories } from '@/shared/api/catalogs'
import { useState } from 'react'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { apiClient } from '@/shared/api/client'
import { ENDPOINTS } from '@/shared/api/endpoints'
import { QUERY_KEYS } from '@/shared/config/constants'
import { useAuth } from '@/shared/hooks/useAuth'
import type { OfferStatus } from '@/entities/offer/model/types'

// Configuración de estados con etiquetas y colores
const STATUS_CONFIG: Record<OfferStatus, { label: string; className: string }> = {
  active: { label: 'Disponible', className: 'bg-green-100 text-green-800' },
  reserved: { label: 'Reservado', className: 'bg-yellow-100 text-yellow-800' },
  completed: { label: 'Intercambiado', className: 'bg-blue-100 text-blue-800' },
  cancelled: { label: 'Cancelado', className: 'bg-red-100 text-red-800' },
  flagged: { label: 'En revisión', className: 'bg-orange-100 text-orange-800' },
}

export default function ItemDetailPage() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const { user } = useAuth()
  const queryClient = useQueryClient()
  const [selectedImage, setSelectedImage] = useState(0)
  const [showDeleteModal, setShowDeleteModal] = useState(false)

  const { data: offer, isLoading, error } = useOfferById(id!)
  const { data: categories } = useCategories()

  const interestMutation = useMutation({
    mutationFn: async () => {
      await apiClient.post(ENDPOINTS.INTEREST(id!), {})
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.OFFER_DETAIL, id] })
    },
  })

  const startConversationMutation = useMutation({
    mutationFn: async (offerId: string) => {
      const { data } = await apiClient.post(ENDPOINTS.START_CONVERSATION(offerId))
      return data
    },
    onSuccess: (data) => {
      navigate(`/app/chat/${data.id}`)
    },
    onError: (error: any) => {
      console.error('Error starting conversation:', error)
      alert(error.response?.data?.detail || 'Error al iniciar conversación')
    },
  })

  const deleteMutation = useMutation({
    mutationFn: async () => {
      await apiClient.delete(ENDPOINTS.DELETE_OFFER(id!))
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.MY_OFFERS] })
      queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.OFFERS] })
      navigate('/app/my-items')
    },
    onError: (error: any) => {
      console.error('Error deleting offer:', error)
      alert(error.response?.data?.detail || 'Error al eliminar la publicación')
      setShowDeleteModal(false)
    },
  })

  const handleDelete = () => {
    deleteMutation.mutate()
  }

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Spinner size="lg" />
      </div>
    )
  }

  if (error || !offer) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-12 text-center">
        <p className="text-state-error mb-4">No se pudo cargar el objeto</p>
        <Button onClick={() => navigate('/app/feed')}>Volver al feed</Button>
      </div>
    )
  }

  const categoryIcon = categories?.find((c) => c.id === offer.category_id)?.icon || '📦'
  const conditionLabel = CONDITIONS.find((c) => c.id === offer.condition)?.name || offer.condition
  const statusConfig = STATUS_CONFIG[offer.status] || STATUS_CONFIG.active

  const isOwner = user?.id === offer.owner_id
  const isCancelled = offer.status === 'cancelled'
  const isEditable = offer.status === 'active' || offer.status === 'reserved'

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <Button variant="ghost" onClick={() => navigate(-1)} className="mb-6">
        <ArrowLeft className="w-4 h-4 mr-2" />
        Volver
      </Button>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Images */}
        <div>
          <div className="aspect-square rounded-2xl overflow-hidden bg-slate-100 mb-4">
            {offer.images[selectedImage] ? (
              <img src={offer.images[selectedImage]} alt={offer.title} className="w-full h-full object-cover" />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-8xl">{categoryIcon}</div>
            )}
          </div>

          {offer.images.length > 1 && (
            <div className="grid grid-cols-4 gap-2">
              {offer.images.map((img, i) => (
                <button
                  key={i}
                  onClick={() => setSelectedImage(i)}
                  className={`aspect-square rounded-lg overflow-hidden border-2 ${
                    selectedImage === i ? 'border-primary' : 'border-transparent'
                  }`}
                >
                  <img src={img} alt={`${offer.title} ${i + 1}`} className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Details */}
        <div>
          <h1 className="text-3xl font-bold text-text-primary mb-4">{offer.title}</h1>

          <div className="flex items-center gap-2 flex-wrap mb-6">
            <Badge variant="eco">
              {categoryIcon} {offer.category_name}
            </Badge>
            <Badge variant="default">{conditionLabel}</Badge>
            <span className={`px-3 py-1 rounded-full text-sm font-medium ${statusConfig.className}`}>
              {statusConfig.label}
            </span>
          </div>

          <Card className="mb-6">
            <h2 className="font-semibold text-text-primary mb-2">Descripción</h2>
            <p className="text-text-secondary whitespace-pre-wrap">{offer.description}</p>
          </Card>

          <Card className="mb-6">
            <h2 className="font-semibold text-text-primary mb-3">Publicado por</h2>
            <div className="flex items-center gap-3">
              <Avatar src={offer.owner_avatar} alt={offer.owner_name} size="lg" />
              <div>
                <p className="font-medium text-text-primary">{offer.owner_name}</p>
                {offer.location_name && (
                  <p className="text-sm text-text-secondary flex items-center gap-1">
                    <MapPin className="w-3 h-3" />
                    {offer.location_name}
                  </p>
                )}
              </div>
            </div>
          </Card>

          <div className="flex items-center gap-1 text-sm text-text-secondary mb-6">
            <Calendar className="w-4 h-4" />
            <span>Publicado el {formatDate(offer.created_at)}</span>
          </div>

          {!isOwner && offer.status === 'active' && (
            <div className="flex gap-3">
              <Button
                className="flex-1"
                onClick={() => startConversationMutation.mutate(offer.id)}
                disabled={startConversationMutation.isPending}
              >
                <MessageCircle className="w-4 h-4 mr-2" />
                {startConversationMutation.isPending ? 'Iniciando...' : 'Contactar'}
              </Button>
              <Button
                variant={offer.is_interested ? 'secondary' : 'ghost'}
                onClick={() => interestMutation.mutate()}
                disabled={interestMutation.isPending}
              >
                <Heart className={`w-5 h-5 ${offer.is_interested ? 'fill-current text-state-error' : ''}`} />
              </Button>
            </div>
          )}

          {isOwner && (
            <div className="flex gap-3">
              <Button
                className="flex-1"
                onClick={() => navigate(`/app/item/edit/${offer.id}`)}
                disabled={!isEditable}
              >
                Editar
              </Button>
              <Button
                variant="danger"
                onClick={() => setShowDeleteModal(true)}
                disabled={isCancelled}
              >
                <Trash2 className="w-4 h-4 mr-2" />
                Eliminar
              </Button>
            </div>
          )}

          {isOwner && isCancelled && (
            <p className="text-sm text-text-secondary mt-3 text-center">
              Esta publicación ha sido cancelada y no puede ser modificada.
            </p>
          )}
        </div>
      </div>

      {/* Delete Confirmation Modal */}
      <Modal isOpen={showDeleteModal} onClose={() => setShowDeleteModal(false)} title="Eliminar publicación" size="sm">
        <div className="text-center">
          <div className="w-16 h-16 bg-state-error/10 rounded-full flex items-center justify-center mx-auto mb-4">
            <AlertTriangle className="w-8 h-8 text-state-error" />
          </div>
          <h3 className="text-lg font-semibold text-text-primary mb-2">
            ¿Estás seguro de eliminar esta publicación?
          </h3>
          <p className="text-text-secondary mb-6">
            Esta acción no se puede deshacer. La publicación "{offer.title}" será eliminada permanentemente.
          </p>
          <div className="flex gap-3">
            <Button
              variant="secondary"
              className="flex-1"
              onClick={() => setShowDeleteModal(false)}
              disabled={deleteMutation.isPending}
            >
              Cancelar
            </Button>
            <Button
              variant="danger"
              className="flex-1"
              onClick={handleDelete}
              disabled={deleteMutation.isPending}
            >
              {deleteMutation.isPending ? 'Eliminando...' : 'Eliminar'}
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  )
}
