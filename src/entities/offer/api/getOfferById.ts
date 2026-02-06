import { useQuery } from '@tanstack/react-query'
import { apiClient } from '@/shared/api/client'
import { ENDPOINTS } from '@/shared/api/endpoints'
import { QUERY_KEYS } from '@/shared/config/constants'
import { OfferDetail } from '../model/types'

interface OfferPhoto {
  id: number
  photo_url: string
  is_primary: boolean
  display_order: number
}

interface ApiOfferDetail {
  id: string
  user_id: string
  title: string
  description: string
  category_id: number
  category_name?: string
  condition: string
  location_id?: number
  location_name?: string
  status: string
  credits_value: number
  views_count: number
  interests_count: number
  is_featured: boolean
  photos: OfferPhoto[]
  user_name?: string
  user_photo?: string
  user_rating?: number
  created_at: string
  updated_at: string
}

function mapApiOfferDetailToOfferDetail(apiOffer: ApiOfferDetail): OfferDetail {
  return {
    id: apiOffer.id,
    title: apiOffer.title,
    description: apiOffer.description,
    category_id: apiOffer.category_id,
    category_name: apiOffer.category_name,
    condition: apiOffer.condition,
    images: apiOffer.photos
      .sort((a, b) => (a.is_primary ? -1 : b.is_primary ? 1 : a.display_order - b.display_order))
      .map((photo) => `${photo.photo_url}`),
    owner_id: apiOffer.user_id,
    owner_name: apiOffer.user_name || 'Usuario',
    owner_avatar: apiOffer.user_photo,
    status: apiOffer.status as OfferDetail['status'],
    location_id: apiOffer.location_id,
    location_name: apiOffer.location_name,
    created_at: apiOffer.created_at,
    updated_at: apiOffer.updated_at,
    interested_count: apiOffer.interests_count,
  }
}

export function useOfferById(id: string) {
  return useQuery({
    queryKey: [QUERY_KEYS.OFFER_DETAIL, id],
    queryFn: async () => {
      const { data } = await apiClient.get<ApiOfferDetail>(ENDPOINTS.OFFER_DETAIL(id))
      return mapApiOfferDetailToOfferDetail(data)
    },
    enabled: !!id,
  })
}
