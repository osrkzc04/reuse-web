import { useQuery } from '@tanstack/react-query'
import { apiClient } from '@/shared/api/client'
import { ENDPOINTS } from '@/shared/api/endpoints'
import { QUERY_KEYS } from '@/shared/config/constants'
import { Badge } from '../model/types'

export function useMyBadges() {
  return useQuery({
    queryKey: [QUERY_KEYS.BADGES, 'my'],
    queryFn: async () => {
      const { data } = await apiClient.get<Badge[]>(ENDPOINTS.MY_BADGES)
      return data
    },
  })
}

export function useBadgesCatalog() {
  return useQuery({
    queryKey: [QUERY_KEYS.BADGES, 'catalog'],
    queryFn: async () => {
      const { data } = await apiClient.get<Badge[]>(ENDPOINTS.BADGES_CATALOG)
      return data
    },
  })
}
