export interface Exchange {
  id: string
  offer_id: string
  offer_title: string
  offer_image?: string
  requester_id: string
  requester_name: string
  requester_avatar?: string
  owner_id: string
  owner_name: string
  owner_avatar?: string
  status: 'pending' | 'confirmed' | 'cancelled'
  points_earned?: number
  created_at: string
  confirmed_at?: string
}
