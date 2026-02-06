import { useQuery } from '@tanstack/react-query'
import { apiClient } from '@/shared/api/client'
import { ENDPOINTS } from '@/shared/api/endpoints'
import { QUERY_KEYS } from '@/shared/config/constants'
import { Offer, OfferFilters } from '../model/types'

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
    owner_name: 'Usuario', // Se debe cargar desde otro endpoint
    status: apiOffer.status as Offer['status'],
    location_id: apiOffer.location_id,
    created_at: apiOffer.created_at,
    updated_at: apiOffer.updated_at,
    interested_count: apiOffer.interests_count,
  }
}

export function useOffers(filters?: OfferFilters) {
  return useQuery({
    queryKey: [QUERY_KEYS.OFFERS, filters],
    queryFn: async () => {
      // Solo enviar category_id si está definido
      const params = filters?.category_id ? { category_id: filters.category_id } : undefined
      const { data } = await apiClient.get<ApiOffer[]>(ENDPOINTS.OFFERS, {
        params,
      })
      return {
        items: data.map(mapApiOfferToOffer),
        total: data.length,
      }
    },
  })
}
