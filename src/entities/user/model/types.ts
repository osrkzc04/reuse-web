export interface User {
  id: string
  email: string
  full_name: string
  avatar_url?: string
  faculty_id?: number
  sustainability_points: number
  level: number
  created_at: string
}

export interface UserProfile extends User {
  bio?: string
  location_id?: number
  total_exchanges: number
  active_offers_count: number
  badges_count: number
}
