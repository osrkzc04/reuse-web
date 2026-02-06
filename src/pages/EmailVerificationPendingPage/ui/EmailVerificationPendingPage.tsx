import { useState } from 'react'
import { Mail, RefreshCw, LogOut } from 'lucide-react'
import { Button } from '@/shared/ui/Button'
import { useAuth } from '@/shared/hooks/useAuth'

export default function EmailVerificationPendingPage() {
  const { user, logout, resendVerificationEmail } = useAuth()
  const [isResending, setIsResending] = useState(false)
  const [resendSuccess, setResendSuccess] = useState(false)
  const [resendError, setResendError] = useState<string | null>(null)

  const handleResendEmail = async () => {
    try {
      setIsResending(true)
      setResendError(null)
      setResendSuccess(false)
      await resendVerificationEmail()
      setResendSuccess(true)
    } catch (err: any) {
      setResendError(err.response?.data?.detail || 'Error al reenviar el correo. Intenta nuevamente.')
    } finally {
      setIsResending(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/10 via-eco-soft/30 to-surface flex items-center justify-center p-4">
      <div className="max-w-md w-full bg-white rounded-2xl shadow-xl p-8 text-center space-y-6">
        {/* Icon */}
        <div className="w-20 h-20 mx-auto bg-gradient-to-br from-primary/10 to-eco-lime/10 rounded-full flex items-center justify-center">
          <Mail className="w-10 h-10 text-primary" />
        </div>

        {/* Title */}
        <div className="space-y-2">
          <h1 className="text-2xl font-bold text-text-primary">
            Verifica tu correo electronico
          </h1>
          <p className="text-text-secondary">
            Hemos enviado un enlace de verificacion a:
          </p>
          {user?.email ? (
            <p className="font-semibold text-primary">
              {user.email}
            </p>
          ) : (
            <p className="text-text-secondary italic">
              (tu correo registrado)
            </p>
          )}
        </div>

        {/* Instructions */}
        <div className="bg-surface rounded-xl p-4 text-left space-y-3">
          <p className="text-sm text-text-secondary">
            Para acceder a todas las funcionalidades de Reuse, necesitas verificar tu correo electronico:
          </p>
          <ol className="text-sm text-text-secondary space-y-2 list-decimal list-inside">
            <li>Revisa tu bandeja de entrada (y la carpeta de spam)</li>
            <li>Haz clic en el enlace de verificacion</li>
            <li>Vuelve a iniciar sesion para continuar</li>
          </ol>
        </div>

        {/* Success message */}
        {resendSuccess && (
          <div className="p-3 rounded-lg bg-eco-soft border border-eco-leaf text-eco-leaf text-sm">
            Correo de verificacion reenviado exitosamente.
          </div>
        )}

        {/* Error message */}
        {resendError && (
          <div className="p-3 rounded-lg bg-state-error/10 border border-state-error text-state-error text-sm">
            {resendError}
          </div>
        )}

        {/* Actions */}
        <div className="space-y-3">
          <Button
            onClick={handleResendEmail}
            disabled={isResending}
            className="w-full"
          >
            {isResending ? (
              <>
                <RefreshCw className="w-4 h-4 mr-2 animate-spin" />
                Reenviando...
              </>
            ) : (
              <>
                <RefreshCw className="w-4 h-4 mr-2" />
                Reenviar correo de verificacion
              </>
            )}
          </Button>

          <Button
            variant="secondary"
            onClick={logout}
            className="w-full"
          >
            <LogOut className="w-4 h-4 mr-2" />
            Cerrar sesion
          </Button>
        </div>
      </div>
    </div>
  )
}
