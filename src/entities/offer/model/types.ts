export type OfferStatus = 'active' | 'reserved' | 'completed' | 'cancelled' | 'flagged'

export interface Offer {
  id: string
  title: string
  description: string
  category_id: number
  category_name?: string
  condition: string
  images: string[]
  owner_id: string
  owner_name: string
  owner_avatar?: string
  status: OfferStatus
  location_id?: number
  location_name?: string
  created_at: string
  updated_at: string
  interested_count: number
  is_interested?: boolean
}

export interface OfferDetail extends Offer {
  interested_users?: Array<{
    id: string
    full_name: string
    avatar_url?: string
  }>
}

export interface OfferFilters {
  category_id?: number
}
