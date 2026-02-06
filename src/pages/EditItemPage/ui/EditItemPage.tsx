import { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { useOfferById } from '@/entities/offer/api/getOfferById'
import { Input } from '@/shared/ui/Input'
import { Textarea } from '@/shared/ui/Textarea'
import { Select } from '@/shared/ui/Select'
import { Button } from '@/shared/ui/Button'
import { Card } from '@/shared/ui/Card'
import { Spinner } from '@/shared/ui/Spinner'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { apiClient } from '@/shared/api/client'
import { ENDPOINTS } from '@/shared/api/endpoints'
import { QUERY_KEYS } from '@/shared/config/constants'
import { useCategories, useLocations } from '@/shared/api/catalogs'
import { CONDITIONS } from '@/shared/config/constants'
import { ArrowLeft } from 'lucide-react'

const editItemSchema = z.object({
  title: z.string().min(5, 'El título debe tener al menos 5 caracteres'),
  description: z.string().min(20, 'La descripción debe tener al menos 20 caracteres'),
  category_id: z.string().min(1, 'Selecciona una categoría'),
  condition: z.string().min(1, 'Selecciona una condición'),
  location_id: z.string().min(1, 'Selecciona una ubicación'),
})

type EditItemFormData = z.infer<typeof editItemSchema>

export default function EditItemPage() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const queryClient = useQueryClient()
  const [error, setError] = useState<string | null>(null)

  const { data: offer, isLoading: offerLoading } = useOfferById(id!)
  const { data: categories, isLoading: categoriesLoading } = useCategories()
  const { data: locations, isLoading: locationsLoading } = useLocations()

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isDirty },
  } = useForm<EditItemFormData>({
    resolver: zodResolver(editItemSchema),
  })

  // Pre-populate form when offer data loads
  useEffect(() => {
    if (offer) {
      reset({
        title: offer.title,
        description: offer.description,
        category_id: offer.category_id?.toString() || '',
        condition: offer.condition,
        location_id: offer.location_id?.toString() || '',
      })
    }
  }, [offer, reset])

  const updateMutation = useMutation({
    mutationFn: async (data: any) => {
      const response = await apiClient.put(ENDPOINTS.UPDATE_OFFER(id!), data)
      return response.data
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.OFFER_DETAIL, id] })
      queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.MY_OFFERS] })
      navigate(`/app/item/${id}`)
    },
    onError: (err: any) => {
      console.error('Error updating offer:', err)

      if (err.response?.status === 422 && err.response?.data?.detail) {
        const detail = err.response.data.detail

        if (Array.isArray(detail)) {
          const errorMessages = detail
            .map((error: any) => {
              const field = error.loc?.[1] || error.loc?.[0] || 'campo'
              return `${field}: ${error.msg}`
            })
            .join(', ')
          setError(`Error de validación: ${errorMessages}`)
        } else if (typeof detail === 'string') {
          setError(detail)
        } else {
          setError('Error de validación. Verifica los campos del formulario.')
        }
      } else if (err.response?.status === 403) {
        setError('No tienes permiso para editar esta oferta')
      } else {
        setError(err.response?.data?.detail || err.message || 'Error al actualizar el objeto')
      }
    },
  })

  const onSubmit = (data: EditItemFormData) => {
    setError(null)
    updateMutation.mutate({
      title: data.title,
      description: data.description,
      category_id: parseInt(data.category_id),
      condition: data.condition,
      location_id: parseInt(data.location_id),
    })
  }

  const isLoading = offerLoading || categoriesLoading || locationsLoading

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Spinner size="lg" />
      </div>
    )
  }

  if (!offer) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-12 text-center">
        <p className="text-state-error mb-4">No se pudo cargar el objeto</p>
        <Button onClick={() => navigate('/app/my-items')}>Volver a mis objetos</Button>
      </div>
    )
  }

  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      <Button variant="ghost" onClick={() => navigate(-1)} className="mb-6">
        <ArrowLeft className="w-4 h-4 mr-2" />
        Volver
      </Button>

      <h1 className="text-3xl font-bold text-text-primary mb-2">Editar objeto</h1>
      <p className="text-text-secondary mb-8">Modifica la información de tu publicación</p>

      <Card>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          <Input label="Título" {...register('title')} error={errors.title?.message} required />

          <Textarea
            label="Descripción"
            {...register('description')}
            error={errors.description?.message}
            placeholder="Describe el objeto, su estado, características principales..."
            rows={5}
            required
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Select
              label="Categoría"
              {...register('category_id')}
              error={errors.category_id?.message}
              options={[
                { value: '', label: 'Selecciona una categoría' },
                ...(categories || []).map((c) => ({
                  value: c.id.toString(),
                  label: `${c.icon || '📦'} ${c.name}`,
                })),
              ]}
              required
            />

            <Select
              label="Condición"
              {...register('condition')}
              error={errors.condition?.message}
              options={[
                { value: '', label: 'Selecciona la condición' },
                ...CONDITIONS.map((c) => ({ value: c.id, label: c.name })),
              ]}
              required
            />
          </div>

          <Select
            label="Ubicación de entrega"
            {...register('location_id')}
            error={errors.location_id?.message}
            options={[
              { value: '', label: 'Selecciona una ubicación' },
              ...(locations || []).map((l) => ({ value: l.id.toString(), label: l.name })),
            ]}
            required
          />

          {/* Existing images preview */}
          {offer.images && offer.images.length > 0 && (
            <div>
              <label className="block text-sm font-medium text-text-primary mb-2">
                Imágenes actuales
              </label>
              <div className="grid grid-cols-4 gap-2">
                {offer.images.map((img, i) => (
                  <div key={i} className="aspect-square rounded-lg overflow-hidden border border-border">
                    <img src={img} alt={`Imagen ${i + 1}`} className="w-full h-full object-cover" />
                  </div>
                ))}
              </div>
              <p className="text-xs text-text-secondary mt-1">
                Para modificar las imágenes, elimina esta publicación y crea una nueva.
              </p>
            </div>
          )}

          {error && (
            <div className="p-3 rounded-lg bg-state-error/10 border border-state-error text-state-error text-sm">
              {error}
            </div>
          )}

          <div className="flex gap-4">
            <Button type="submit" className="flex-1" disabled={updateMutation.isPending || !isDirty}>
              {updateMutation.isPending ? 'Guardando...' : 'Guardar cambios'}
            </Button>
            <Button
              type="button"
              variant="secondary"
              onClick={() => navigate(-1)}
              disabled={updateMutation.isPending}
            >
              Cancelar
            </Button>
          </div>
        </form>
      </Card>
    </div>
  )
}
