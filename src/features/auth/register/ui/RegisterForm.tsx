import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { useAuth } from '@/shared/hooks/useAuth'
import { Input } from '@/shared/ui/Input'
import { Select } from '@/shared/ui/Select'
import { Button } from '@/shared/ui/Button'
import { registerSchema, RegisterFormData } from '../model/schema'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { apiClient } from '@/shared/api/client'
import { ENDPOINTS } from '@/shared/api/endpoints'
import { useFaculties } from '@/shared/api/catalogs'

export function RegisterForm() {
  const { login } = useAuth()
  const navigate = useNavigate()
  const [error, setError] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const { data: faculties } = useFaculties()

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterFormData>({
    resolver: zodResolver(registerSchema),
  })

  const onSubmit = async (data: RegisterFormData) => {
    try {
      setError(null)
      setIsLoading(true)

      const { confirm_password, ...registerData } = data
      await apiClient.post(ENDPOINTS.REGISTER, {
        ...registerData,
        faculty_id: parseInt(data.faculty_id),
      })

      await login(data.email, data.password)
      navigate('/email-verification-pending')
    } catch (err: any) {
      const detail = err.response?.data?.detail
      if (Array.isArray(detail)) {
        setError(detail.map((e: any) => e.msg).join('. '))
      } else if (typeof detail === 'string') {
        setError(detail)
      } else {
        setError('Error al registrarse. Intenta nuevamente.')
      }
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <Input
        label="Nombre completo"
        {...register('full_name')}
        error={errors.full_name?.message}
        placeholder="Juan Pérez"
        required
      />

      <Input
        label="Correo electrónico"
        type="email"
        {...register('email')}
        error={errors.email?.message}
        placeholder="juan.perez@puce.edu.ec"
        required
      />

      <Select
        label="Facultad"
        {...register('faculty_id')}
        error={errors.faculty_id?.message}
        options={[{ value: '', label: 'Selecciona tu facultad' }, ...(faculties || []).map((f) => ({ value: f.id.toString(), label: f.name }))]}
        required
      />

      <Input
        label="Contraseña"
        type="password"
        {...register('password')}
        error={errors.password?.message}
        required
      />

      <Input
        label="Confirmar contraseña"
        type="password"
        {...register('confirm_password')}
        error={errors.confirm_password?.message}
        required
      />

      {error && (
        <div className="p-3 rounded-lg bg-state-error/10 border border-state-error text-state-error text-sm">
          {error}
        </div>
      )}

      <Button type="submit" className="w-full" disabled={isLoading}>
        {isLoading ? 'Registrando...' : 'Registrarse'}
      </Button>
    </form>
  )
}
