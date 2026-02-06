import axios from 'axios'
import { env } from '@/shared/config/env'

const API_BASE_URL = env.apiBaseUrl

export const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
})

// Rutas públicas que NO requieren token de autorización
const PUBLIC_ROUTES = [
  '/auth/login',
  '/auth/register',
  '/auth/refresh',
  '/auth/verify-email',
  '/faculties',
  '/categories',
  '/locations',
]

// Función para verificar si una ruta es pública
const isPublicRoute = (url: string, method: string): boolean => {
  if (!url) return false

  const upperMethod = method?.toUpperCase() || 'GET'

  // Verificar rutas exactas (todas las HTTP methods)
  if (PUBLIC_ROUTES.some(route => url === route || url.endsWith(route))) {
    return true
  }

  // Solo GET es público para estas rutas:
  if (upperMethod === 'GET') {
    // Rutas protegidas que NO son públicas (verificar primero)
    const protectedRoutes = [
      '/offers/my-offers',
      '/my-interests',
      '/exchanges/my-exchanges',
      '/users/me',
    ]
    if (protectedRoutes.some(route => url === route || url.startsWith(route))) {
      return false
    }

    // GET /offers (lista pública)
    if (url === '/offers' || url.match(/^\/offers\?/)) {
      return true
    }

    // GET /offers/{uuid} (detalle público) - solo UUIDs válidos
    // UUID formato: 8-4-4-4-12 caracteres hexadecimales
    if (url.match(/^\/offers\/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i)) {
      return true
    }

    // GET /offers/{uuid}/photos (fotos públicas)
    if (url.match(/^\/offers\/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}\/photos$/i)) {
      return true
    }

    // GET /users/{uuid} (perfil público)
    if (url.match(/^\/users\/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i)) {
      return true
    }
  }

  return false
}

// Request interceptor para agregar token solo a rutas protegidas
apiClient.interceptors.request.use((config) => {
  const url = config.url || ''
  const method = config.method || 'get'

  // Solo agregar token si NO es una ruta pública
  if (!isPublicRoute(url, method)) {
    const token = localStorage.getItem('access_token')
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
  }

  return config
})

// Response interceptor para manejar errores
apiClient.interceptors.response.use(
  (response) => response,
  async (error) => {
    if (error.response?.status === 401) {
      // Token expirado, intentar refresh
      const refreshToken = localStorage.getItem('refresh_token')
      if (refreshToken) {
        try {
          const { data } = await axios.post(`${API_BASE_URL}/auth/refresh`, {
            refresh_token: refreshToken,
          })
          localStorage.setItem('access_token', data.access_token)
          // Reintentar request original
          error.config.headers.Authorization = `Bearer ${data.access_token}`
          return axios(error.config)
        } catch {
          // Refresh falló, logout
          localStorage.removeItem('access_token')
          localStorage.removeItem('refresh_token')
          window.location.href = '/auth'
        }
      }
    }
    return Promise.reject(error)
  }
)
