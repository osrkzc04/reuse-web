export interface Conversation {
  id: string
  offer_id: string
  user1_id: string
  user2_id: string
  is_active: boolean
  created_at: string
  updated_at: string
  other_user_id: string | null
  other_user_name: string | null
  other_user_photo: string | null
  offer_title: string | null
  offer_photo: string | null
  last_message: string | null
  last_message_at: string | null
  unread_count: number
}

export interface ConversationDetail {
  id: string
  offer_id: string
  user1_id: string
  user2_id: string
  is_active: boolean
  created_at: string
  updated_at: string
  other_user_id: string
  other_user_name: string | null
  other_user_photo: string | null
  offer_title: string | null
  offer_photo: string | null
  last_message: string | null
  last_message_at: string | null
  unread_count?: number
}

export interface Message {
  id: string
  conversation_id: string
  from_user_id: string
  content: string
  is_read: boolean
  read_at?: string | null
  created_at: string
  from_user_name?: string | null
  from_user_photo?: string | null
}
