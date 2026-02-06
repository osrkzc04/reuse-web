export interface Badge {
  id: string
  name: string
  description: string
  icon: string
  rarity: 'common' | 'rare' | 'epic' | 'legendary'
  points_required?: number
  unlocked_at?: string
  is_unlocked: boolean
}
