import { useQuery } from '@tanstack/react-query'
import { apiClient } from '@/shared/api/client'
import { ENDPOINTS } from '@/shared/api/endpoints'
import { QUERY_KEYS } from '@/shared/config/constants'
import { OfferCard } from '@/entities/offer/ui/OfferCard'
import { Skeleton } from '@/shared/ui/Skeleton'
import { Button } from '@/shared/ui/Button'
import { useNavigate } from 'react-router-dom'
import { Plus } from 'lucide-react'
import type { Offer } from '@/entities/offer/model/types'

interface OfferPhoto {
  id: number
  photo_url: string
  is_primary: boolean
  display_order: number
}

interface ApiOffer {
  id: string
  user_id: string
  title: string
  description: string
  category_id: number
  condition: string
  location_id?: number
  status: string
  credits_value: number
  views_count: number
  interests_count: number
  is_featured: boolean
  photos: OfferPhoto[]
  created_at: string
  updated_at: string
}

function mapApiOfferToOffer(apiOffer: ApiOffer): Offer {
  return {
    id: apiOffer.id,
    title: apiOffer.title,
    description: apiOffer.description,
    category_id: apiOffer.category_id,
    condition: apiOffer.condition,
    images: apiOffer.photos
      .sort((a, b) => (a.is_primary ? -1 : b.is_primary ? 1 : a.display_order - b.display_order))
      .map((photo) => `${photo.photo_url}`),
    owner_id: apiOffer.user_id,
    owner_name: 'Usuario',
    status: apiOffer.status as Offer['status'],
    location_id: apiOffer.location_id,
    created_at: apiOffer.created_at,
    updated_at: apiOffer.updated_at,
    interested_count: apiOffer.interests_count,
  }
}

export default function MyItemsPage() {
  const navigate = useNavigate()

  const { data: offers, isLoading } = useQuery({
    queryKey: [QUERY_KEYS.MY_OFFERS],
    queryFn: async () => {
      const { data } = await apiClient.get<ApiOffer[]>(ENDPOINTS.MY_OFFERS)
      return data.map(mapApiOfferToOffer)
    },
  })

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-text-primary mb-2">Mis objetos</h1>
          <p className="text-text-secondary">Gestiona tus publicaciones</p>
        </div>
        <Button onClick={() => navigate('/app/item/create')}>
          <Plus className="w-4 h-4 mr-2" />
          Nuevo objeto
        </Button>
      </div>

      {isLoading && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {Array.from({ length: 4 }).map((_, i) => (
            <Skeleton key={i} className="aspect-square" />
          ))}
        </div>
      )}

      {offers && offers.length === 0 && (
        <div className="text-center py-12">
          <p className="text-text-secondary mb-4">Aún no has publicado ningún objeto</p>
          <Button onClick={() => navigate('/app/item/create')}>Publicar mi primer objeto</Button>
        </div>
      )}

      {offers && offers.length > 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {offers.map((offer) => (
            <OfferCard key={offer.id} offer={offer} showStatus />
          ))}
        </div>
      )}
    </div>
  )
}
