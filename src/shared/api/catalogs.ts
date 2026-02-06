import { useQuery } from '@tanstack/react-query'
import { apiClient } from './client'
import { ENDPOINTS } from './endpoints'

export interface Category {
  id: number
  name: string
  description?: string
  parent_id?: number
  icon?: string
  is_active: boolean
}

export interface Location {
  id: number
  name: string
  description?: string
  latitude?: number
  longitude?: number
  is_active: boolean
}

export interface Faculty {
  id: number
  name: string
  description?: string
  is_active: boolean
}

export function useCategories() {
  return useQuery({
    queryKey: ['categories'],
    queryFn: async () => {
      const { data } = await apiClient.get<Category[]>(ENDPOINTS.CATEGORIES)
      return data
    },
    staleTime: 1000 * 60 * 5, // 5 minutos - los catálogos no cambian frecuentemente
  })
}

export function useLocations() {
  return useQuery({
    queryKey: ['locations'],
    queryFn: async () => {
      const { data } = await apiClient.get<Location[]>(ENDPOINTS.LOCATIONS)
      return data
    },
    staleTime: 1000 * 60 * 5,
  })
}

export function useFaculties() {
  return useQuery({
    queryKey: ['faculties'],
    queryFn: async () => {
      const { data } = await apiClient.get<Faculty[]>(ENDPOINTS.FACULTIES)
      return data
    },
    staleTime: 1000 * 60 * 5,
  })
}
