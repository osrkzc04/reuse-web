import React, { createContext, useState, useEffect, ReactNode } from 'react'
import { apiClient } from '@/shared/api/client'
import { ENDPOINTS } from '@/shared/api/endpoints'

export interface User {
  id: string
  email: string
  full_name: string
  sustainability_points: number
  level: number
  avatar_url?: string
  faculty_id?: number
  is_email_verified: boolean
  role: 'estudiante' | 'moderador' | 'administrador'
}

interface AuthContextType {
  user: User | null
  isAuthenticated: boolean
  isLoading: boolean
  isEmailVerified: boolean
  hasPendingVerification: boolean
  login: (email: string, password: string) => Promise<void>
  logout: () => void
  refetch: () => Promise<void>
  resendVerificationEmail: () => Promise<void>
}

export const AuthContext = createContext<AuthContextType | undefined>(undefined)

interface AuthProviderProps {
  children: ReactNode
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [hasPendingVerification, setHasPendingVerification] = useState(false)

  const fetchUser = async () => {
    const token = localStorage.getItem('access_token')
    if (!token) {
      setIsLoading(false)
      setHasPendingVerification(false)
      return
    }

    try {
      const { data } = await apiClient.get(ENDPOINTS.ME)
      setUser(data)
      setHasPendingVerification(false)
    } catch (error: any) {
      const errorDetail = error.response?.data?.detail
      if (errorDetail === 'Usuario inactivo' && error.response?.status === 400) {
        // El usuario tiene tokens válidos pero está pending_verification
        setHasPendingVerification(true)
        setUser(null)
      } else {
        // Otro error - limpiar tokens
        localStorage.removeItem('access_token')
        localStorage.removeItem('refresh_token')
        setUser(null)
        setHasPendingVerification(false)
      }
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    fetchUser()
  }, [])

  const login = async (email: string, password: string) => {
    const { data } = await apiClient.post(ENDPOINTS.LOGIN, { email, password })
    localStorage.setItem('access_token', data.access_token)
    localStorage.setItem('refresh_token', data.refresh_token)
    await fetchUser()
  }

  const logout = () => {
    localStorage.removeItem('access_token')
    localStorage.removeItem('refresh_token')
    setUser(null)
    setHasPendingVerification(false)
    window.location.href = '/'
  }

  const resendVerificationEmail = async () => {
    await apiClient.post(ENDPOINTS.RESEND_VERIFICATION)
  }

  const isEmailVerified = user?.is_email_verified ?? false
  const isAuthenticated = !!user || hasPendingVerification

  return (
    <AuthContext.Provider value={{
      user,
      isAuthenticated,
      isLoading,
      isEmailVerified,
      hasPendingVerification,
      login,
      logout,
      refetch: fetchUser,
      resendVerificationEmail
    }}>
      {children}
    </AuthContext.Provider>
  )
}
