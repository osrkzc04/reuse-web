import { useQuery } from '@tanstack/react-query'
import { apiClient } from '@/shared/api/client'
import { ENDPOINTS } from '@/shared/api/endpoints'
import { QUERY_KEYS } from '@/shared/config/constants'
import { Exchange } from '../model/types'

export function useExchanges() {
  return useQuery({
    queryKey: [QUERY_KEYS.EXCHANGES],
    queryFn: async () => {
      const { data } = await apiClient.get<Exchange[]>(ENDPOINTS.MY_EXCHANGES)
      return data
    },
  })
}
