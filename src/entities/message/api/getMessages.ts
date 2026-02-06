import { useQuery } from '@tanstack/react-query'
import { apiClient } from '@/shared/api/client'
import { ENDPOINTS } from '@/shared/api/endpoints'
import { QUERY_KEYS } from '@/shared/config/constants'
import { Conversation, ConversationDetail, Message } from '../model/types'

export function useConversations() {
  return useQuery({
    queryKey: [QUERY_KEYS.CONVERSATIONS],
    queryFn: async () => {
      const { data } = await apiClient.get<Conversation[]>(ENDPOINTS.CONVERSATIONS)
      return data
    },
  })
}

export function useConversation(conversationId: string | undefined) {
  return useQuery({
    queryKey: [QUERY_KEYS.CONVERSATIONS, conversationId],
    queryFn: async () => {
      const { data } = await apiClient.get<ConversationDetail>(ENDPOINTS.CONVERSATION(conversationId!))
      return data
    },
    enabled: !!conversationId,
  })
}

export function useMessages(conversationId: string) {
  return useQuery({
    queryKey: [QUERY_KEYS.MESSAGES, conversationId],
    queryFn: async () => {
      const { data } = await apiClient.get<Message[]>(ENDPOINTS.MESSAGES(conversationId))
      // Backend returns newest first, reverse for chat display (oldest first)
      return data.reverse()
    },
    enabled: !!conversationId,
    refetchInterval: 3000, // Poll every 3 seconds for new messages
  })
}
