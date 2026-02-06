import { useQuery } from '@tanstack/react-query'
import { apiClient } from '@/shared/api/client'
import { QUERY_KEYS } from '@/shared/config/constants'
import { UserProfile } from '../model/types'

export function useUser(userId: string) {
  return useQuery({
    queryKey: [QUERY_KEYS.USER_PROFILE, userId],
    queryFn: async () => {
      const { data } = await apiClient.get<UserProfile>(`/users/${userId}`)
      return data
    },
    enabled: !!userId,
  })
}
