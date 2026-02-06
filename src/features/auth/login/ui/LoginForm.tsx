import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { useAuth } from '@/shared/hooks/useAuth'
import { Input } from '@/shared/ui/Input'
import { Button } from '@/shared/ui/Button'
import { loginSchema, LoginFormData } from '../model/schema'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

export function LoginForm() {
  const { login } = useAuth()
  const navigate = useNavigate()
  const [error, setError] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(false)

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
  })

  const onSubmit = async (data: LoginFormData) => {
    try {
      setError(null)
      setIsLoading(true)
      await login(data.email, data.password)
      navigate('/app/feed')
    } catch (err: any) {
      setError(err.response?.data?.detail || 'Error al iniciar sesión. Verifica tus credenciales.')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <Input label="Correo electrónico" type="email" {...register('email')} error={errors.email?.message} required />

      <Input
        label="Contraseña"
        type="password"
        {...register('password')}
        error={errors.password?.message}
        required
      />

      {error && (
        <div className="p-3 rounded-lg bg-state-error/10 border border-state-error text-state-error text-sm">
          {error}
        </div>
      )}

      <Button type="submit" className="w-full" disabled={isLoading}>
        {isLoading ? 'Iniciando sesión...' : 'Iniciar sesión'}
      </Button>
    </form>
  )
}
