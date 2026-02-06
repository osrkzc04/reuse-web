import { Navigate } from 'react-router-dom'
import { useAuth } from '@/shared/hooks/useAuth'
import { Spinner } from '@/shared/ui/Spinner'
import { ReactNode } from 'react'

interface RouteGuardProps {
  children: ReactNode
}

export function ProtectedRoute({ children }: RouteGuardProps) {
  const { isAuthenticated, isLoading, isEmailVerified, hasPendingVerification } = useAuth()

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-surface">
        <Spinner size="lg" />
      </div>
    )
  }

  if (!isAuthenticated) {
    return <Navigate to="/auth" replace />
  }

  // Si el usuario tiene tokens pero está pending verification (no pudo cargar /users/me)
  // o si el usuario está cargado pero no verificó email, redirigir a verificación
  if (hasPendingVerification || !isEmailVerified) {
    return <Navigate to="/email-verification-pending" replace />
  }

  return <>{children}</>
}

export function GuestRoute({ children }: RouteGuardProps) {
  const { isAuthenticated, isLoading, isEmailVerified, hasPendingVerification } = useAuth()

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-surface">
        <Spinner size="lg" />
      </div>
    )
  }

  if (isAuthenticated) {
    // Si tiene tokens pero está pending verification o no verificó email, ir a verificación
    if (hasPendingVerification || !isEmailVerified) {
      return <Navigate to="/email-verification-pending" replace />
    }
    return <Navigate to="/app/feed" replace />
  }

  return <>{children}</>
}

// Guard para la página de verificación pendiente
// Permite acceso si tiene tokens pero está pending verification O si está autenticado pero no verificado
export function EmailVerificationPendingRoute({ children }: RouteGuardProps) {
  const { isAuthenticated, isLoading, isEmailVerified, hasPendingVerification, user } = useAuth()

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-surface">
        <Spinner size="lg" />
      </div>
    )
  }

  // Si no tiene tokens (ni autenticado ni pending), ir a login
  if (!isAuthenticated && !hasPendingVerification) {
    return <Navigate to="/auth" replace />
  }

  // Si ya está verificado (user cargado y verificado), ir al feed
  if (user && isEmailVerified) {
    return <Navigate to="/app/feed" replace />
  }

  // Permitir acceso: tiene tokens pero pending verification, o tiene user pero no verificado
  return <>{children}</>
}

// Guard para rutas de administracion
// Solo permite acceso a usuarios con rol administrador o moderador
export function AdminRoute({ children }: RouteGuardProps) {
  const { user, isLoading, isAuthenticated } = useAuth()

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-surface">
        <Spinner size="lg" />
      </div>
    )
  }

  if (!isAuthenticated || !user) {
    return <Navigate to="/auth" replace />
  }

  // Solo permitir administradores y moderadores
  if (user.role !== 'administrador' && user.role !== 'moderador') {
    return <Navigate to="/app/feed" replace />
  }

  return <>{children}</>
}

// Guard para rutas exclusivas de estudiantes
// Bloquea acceso a administradores y moderadores
export function StudentOnlyRoute({ children }: RouteGuardProps) {
  const { user, isLoading, isAuthenticated, isEmailVerified, hasPendingVerification } = useAuth()

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-surface">
        <Spinner size="lg" />
      </div>
    )
  }

  if (!isAuthenticated || !user) {
    return <Navigate to="/auth" replace />
  }

  if (hasPendingVerification || !isEmailVerified) {
    return <Navigate to="/email-verification-pending" replace />
  }

  // Bloquear admin y moderador - redirigir a feed
  if (user.role === 'administrador' || user.role === 'moderador') {
    return <Navigate to="/app/feed" replace />
  }

  return <>{children}</>
}
