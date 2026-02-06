import { useEffect, useState } from 'react'
import { useSearchParams, useNavigate } from 'react-router-dom'
import { CheckCircle, XCircle, Loader2 } from 'lucide-react'
import { Button } from '@/shared/ui/Button'
import { apiClient } from '@/shared/api/client'
import { ENDPOINTS } from '@/shared/api/endpoints'

type VerificationStatus = 'loading' | 'success' | 'error'

export default function VerifyEmailPage() {
  const [searchParams] = useSearchParams()
  const navigate = useNavigate()
  const [status, setStatus] = useState<VerificationStatus>('loading')
  const [errorMessage, setErrorMessage] = useState<string>('')

  const token = searchParams.get('token')

  useEffect(() => {
    const verifyEmail = async () => {
      if (!token) {
        setStatus('error')
        setErrorMessage('Token de verificacion no proporcionado.')
        return
      }

      try {
        await apiClient.post(ENDPOINTS.VERIFY_EMAIL, { token })
        setStatus('success')
      } catch (err: any) {
        setStatus('error')
        setErrorMessage(
          err.response?.data?.detail ||
          'Error al verificar el correo. El enlace puede haber expirado o ser invalido.'
        )
      }
    }

    verifyEmail()
  }, [token])

  const handleGoToLogin = () => {
    navigate('/auth')
  }

  const handleGoToApp = () => {
    navigate('/app/feed')
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/10 via-eco-soft/30 to-surface flex items-center justify-center p-4">
      <div className="max-w-md w-full bg-white rounded-2xl shadow-xl p-8 text-center space-y-6">
        {/* Loading state */}
        {status === 'loading' && (
          <>
            <div className="w-20 h-20 mx-auto bg-gradient-to-br from-primary/10 to-eco-lime/10 rounded-full flex items-center justify-center">
              <Loader2 className="w-10 h-10 text-primary animate-spin" />
            </div>
            <div className="space-y-2">
              <h1 className="text-2xl font-bold text-text-primary">
                Verificando tu correo...
              </h1>
              <p className="text-text-secondary">
                Por favor espera mientras validamos tu cuenta.
              </p>
            </div>
          </>
        )}

        {/* Success state */}
        {status === 'success' && (
          <>
            <div className="w-20 h-20 mx-auto bg-eco-soft rounded-full flex items-center justify-center">
              <CheckCircle className="w-10 h-10 text-eco-leaf" />
            </div>
            <div className="space-y-2">
              <h1 className="text-2xl font-bold text-text-primary">
                Correo verificado
              </h1>
              <p className="text-text-secondary">
                Tu cuenta ha sido verificada exitosamente. Ya puedes acceder a todas las funcionalidades de Reuse.
              </p>
            </div>
            <div className="space-y-3">
              <Button onClick={handleGoToApp} className="w-full">
                Ir a la aplicacion
              </Button>
              <Button variant="secondary" onClick={handleGoToLogin} className="w-full">
                Iniciar sesion
              </Button>
            </div>
          </>
        )}

        {/* Error state */}
        {status === 'error' && (
          <>
            <div className="w-20 h-20 mx-auto bg-state-error/10 rounded-full flex items-center justify-center">
              <XCircle className="w-10 h-10 text-state-error" />
            </div>
            <div className="space-y-2">
              <h1 className="text-2xl font-bold text-text-primary">
                Error de verificacion
              </h1>
              <p className="text-text-secondary">
                {errorMessage}
              </p>
            </div>
            <div className="bg-surface rounded-xl p-4 text-left space-y-2">
              <p className="text-sm text-text-secondary font-medium">
                Posibles soluciones:
              </p>
              <ul className="text-sm text-text-secondary space-y-1 list-disc list-inside">
                <li>Solicita un nuevo correo de verificacion</li>
                <li>Verifica que el enlace este completo</li>
                <li>Contacta a soporte si el problema persiste</li>
              </ul>
            </div>
            <Button onClick={handleGoToLogin} className="w-full">
              Ir a iniciar sesion
            </Button>
          </>
        )}

        {/* Help text */}
        <p className="text-xs text-text-secondary">
          Si tienes problemas, contacta a soporte en{' '}
          <a href="mailto:soporte@reuse.puce.edu.ec" className="text-primary hover:underline">
            soporte@reuse.puce.edu.ec
          </a>
        </p>
      </div>
    </div>
  )
}
