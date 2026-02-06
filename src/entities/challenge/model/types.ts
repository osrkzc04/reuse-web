export interface Challenge {
  id: number
  title: string
  description: string
  frequency: string
  difficulty: string
  points_reward: number
  credits_reward: number
  badge_reward?: string | null
  start_date: string
  end_date: string
  requirement_type: string
  requirement_value: number
  requirement_metadata?: Record<string, unknown> | null
  icon?: string | null
  educational_content?: string | null
  is_active: boolean
  participants_count: number
  completions_count: number
  // For user-specific data (if enrolled)
  is_enrolled?: boolean
  progress?: number
  is_completed?: boolean
}
