import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { apiClient } from '@/shared/api/client'
import { ENDPOINTS } from '@/shared/api/endpoints'
import type {
  Exchange,
  ExchangeDetail,
  ExchangeCreatePayload,
  ExchangeCancelPayload,
  ExchangeConfirmPayload,
  ExchangeRatingPayload,
  ExchangeRating,
} from '../model/types'

const EXCHANGE_KEYS = {
  all: ['exchanges'] as const,
  list: () => [...EXCHANGE_KEYS.all, 'list'] as const,
  detail: (id: string) => [...EXCHANGE_KEYS.all, 'detail', id] as const,
  ratings: (id: string) => [...EXCHANGE_KEYS.all, 'ratings', id] as const,
}

// ============ QUERIES ============

/**
 * Hook para obtener lista de intercambios del usuario
 * Retorna los 50 intercambios más recientes
 */
export function useExchanges() {
  return useQuery({
    queryKey: EXCHANGE_KEYS.list(),
    queryFn: async () => {
      const { data } = await apiClient.get<ExchangeDetail[]>(ENDPOINTS.EXCHANGES)
      return data
    },
  })
}

/**
 * Hook para obtener detalle de un intercambio
 */
export function useExchangeDetail(exchangeId: string | undefined) {
  return useQuery({
    queryKey: EXCHANGE_KEYS.detail(exchangeId!),
    queryFn: async () => {
      const { data } = await apiClient.get<ExchangeDetail>(ENDPOINTS.EXCHANGE(exchangeId!))
      return data
    },
    enabled: !!exchangeId,
  })
}

/**
 * Hook para obtener ratings de un intercambio
 */
export function useExchangeRatings(exchangeId: string | undefined) {
  return useQuery({
    queryKey: EXCHANGE_KEYS.ratings(exchangeId!),
    queryFn: async () => {
      const { data } = await apiClient.get<ExchangeRating[]>(ENDPOINTS.EXCHANGE_RATINGS(exchangeId!))
      return data
    },
    enabled: !!exchangeId,
  })
}

// ============ MUTATIONS ============

/**
 * Hook para crear/proponer un intercambio
 */
export function useCreateExchange() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: async (payload: ExchangeCreatePayload) => {
      const { data } = await apiClient.post<Exchange>(ENDPOINTS.EXCHANGES, payload)
      return data
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: EXCHANGE_KEYS.all })
    },
  })
}

/**
 * Hook para aceptar un intercambio (solo seller)
 */
export function useAcceptExchange() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: async (exchangeId: string) => {
      const { data } = await apiClient.post(ENDPOINTS.ACCEPT_EXCHANGE(exchangeId))
      return data
    },
    onSuccess: (_data, exchangeId) => {
      queryClient.invalidateQueries({ queryKey: EXCHANGE_KEYS.all })
      queryClient.invalidateQueries({ queryKey: EXCHANGE_KEYS.detail(exchangeId) })
    },
  })
}

/**
 * Hook para rechazar un intercambio (cancelar con razón)
 */
export function useRejectExchange() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: async ({ exchangeId, reason }: { exchangeId: string; reason: string }) => {
      const { data } = await apiClient.post(ENDPOINTS.CANCEL_EXCHANGE(exchangeId), {
        cancellation_reason: reason,
      })
      return data
    },
    onSuccess: (_data, { exchangeId }) => {
      queryClient.invalidateQueries({ queryKey: EXCHANGE_KEYS.all })
      queryClient.invalidateQueries({ queryKey: EXCHANGE_KEYS.detail(exchangeId) })
    },
  })
}

/**
 * Hook para confirmar un intercambio (ambas partes)
 */
export function useConfirmExchange() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: async ({
      exchangeId,
      payload,
    }: {
      exchangeId: string
      payload?: ExchangeConfirmPayload
    }) => {
      const { data } = await apiClient.post(ENDPOINTS.CONFIRM_EXCHANGE(exchangeId), payload || {})
      return data
    },
    onSuccess: (_data, { exchangeId }) => {
      queryClient.invalidateQueries({ queryKey: EXCHANGE_KEYS.all })
      queryClient.invalidateQueries({ queryKey: EXCHANGE_KEYS.detail(exchangeId) })
    },
  })
}

/**
 * Hook para cancelar un intercambio
 */
export function useCancelExchange() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: async ({
      exchangeId,
      payload,
    }: {
      exchangeId: string
      payload: ExchangeCancelPayload
    }) => {
      const { data } = await apiClient.post(ENDPOINTS.CANCEL_EXCHANGE(exchangeId), payload)
      return data
    },
    onSuccess: (_data, { exchangeId }) => {
      queryClient.invalidateQueries({ queryKey: EXCHANGE_KEYS.all })
      queryClient.invalidateQueries({ queryKey: EXCHANGE_KEYS.detail(exchangeId) })
    },
  })
}

/**
 * Hook para calificar un intercambio completado
 */
export function useRateExchange() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: async ({
      exchangeId,
      payload,
    }: {
      exchangeId: string
      payload: ExchangeRatingPayload
    }) => {
      const { data } = await apiClient.post<ExchangeRating>(
        ENDPOINTS.RATE_EXCHANGE(exchangeId),
        payload
      )
      return data
    },
    onSuccess: (_data, { exchangeId }) => {
      queryClient.invalidateQueries({ queryKey: EXCHANGE_KEYS.ratings(exchangeId) })
      queryClient.invalidateQueries({ queryKey: EXCHANGE_KEYS.detail(exchangeId) })
    },
  })
}
