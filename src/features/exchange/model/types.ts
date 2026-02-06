export type ExchangeStatus =
  | 'pending'
  | 'accepted'
  | 'in_progress'
  | 'completed'
  | 'cancelled'
  | 'disputed'

export interface Exchange {
  id: string
  offer_id: string
  buyer_id: string
  seller_id: string
  location_id: number | null
  status: ExchangeStatus
  credits_amount: number
  buyer_confirmed: boolean
  seller_confirmed: boolean
  buyer_confirmed_at: string | null
  seller_confirmed_at: string | null
  scheduled_at: string | null
  completed_at: string | null
  cancellation_reason: string | null
  created_at: string
  updated_at: string
}

export interface ExchangeDetail extends Exchange {
  offer_title: string | null
  offer_photo: string | null
  buyer_name: string | null
  buyer_photo: string | null
  seller_name: string | null
  seller_photo: string | null
  location_name: string | null
}

export interface ExchangeCreatePayload {
  offer_id: string
  location_id?: number | null
  scheduled_at?: string | null
  notes?: string | null
}

export interface ExchangeCancelPayload {
  cancellation_reason: string
}

export interface ExchangeConfirmPayload {
  notes?: string | null
}

export interface ExchangeRatingPayload {
  rating: number // 1-5
  comment?: string | null
}

export interface ExchangeRating {
  id: number
  exchange_id: string
  rater_user_id: string
  rated_user_id: string
  rating: number
  comment: string | null
  created_at: string
}
