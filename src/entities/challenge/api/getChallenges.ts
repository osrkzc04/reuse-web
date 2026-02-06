import { useQuery } from '@tanstack/react-query'
import { apiClient } from '@/shared/api/client'
import { ENDPOINTS } from '@/shared/api/endpoints'
import { QUERY_KEYS } from '@/shared/config/constants'
import { Challenge } from '../model/types'

export function useChallenges() {
  return useQuery({
    queryKey: [QUERY_KEYS.CHALLENGES],
    queryFn: async () => {
      const { data } = await apiClient.get<Challenge[]>(ENDPOINTS.CHALLENGES)
      return data
    },
  })
}

export function useMyChallenges() {
  return useQuery({
    queryKey: [QUERY_KEYS.CHALLENGES, 'active'],
    queryFn: async () => {
      const { data } = await apiClient.get<Challenge[]>(ENDPOINTS.MY_CHALLENGES_ACTIVE)
      return data
    },
  })
}
