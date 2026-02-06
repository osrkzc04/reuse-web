import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Input } from '@/shared/ui/Input'
import { Textarea } from '@/shared/ui/Textarea'
import { Select } from '@/shared/ui/Select'
import { Button } from '@/shared/ui/Button'
import { Card } from '@/shared/ui/Card'
import { ImageUpload } from '@/shared/ui/ImageUpload'
import { Spinner } from '@/shared/ui/Spinner'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useMutation } from '@tanstack/react-query'
import { apiClient } from '@/shared/api/client'
import { ENDPOINTS } from '@/shared/api/endpoints'
import { useCategories, useLocations } from '@/shared/api/catalogs'
import { CONDITIONS } from '@/shared/config/constants'
import { ArrowLeft } from 'lucide-react'

const createItemSchema = z.object({
  title: z.string().min(5, 'El título debe tener al menos 5 caracteres'),
  description: z.string().min(20, 'La descripción debe tener al menos 20 caracteres'),
  category_id: z.string().min(1, 'Selecciona una categoría'),
  condition: z.string().min(1, 'Selecciona una condición'),
  location_id: z.string().min(1, 'Selecciona una ubicación'),
})

type CreateItemFormData = z.infer<typeof createItemSchema>

export default function CreateItemPage() {
  const navigate = useNavigate()
  const [error, setError] = useState<string | null>(null)
  const [images, setImages] = useState<File[]>([])
  const [uploadProgress, setUploadProgress] = useState<string | null>(null)

  // Cargar catálogos desde el API
  const { data: categories, isLoading: categoriesLoading } = useCategories()
  const { data: locations, isLoading: locationsLoading } = useLocations()

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<CreateItemFormData>({
    resolver: zodResolver(createItemSchema),
  })

  const createMutation = useMutation({
    mutationFn: async (data: any) => {
      // Crear la oferta primero
      const response = await apiClient.post(ENDPOINTS.CREATE_OFFER, data)
      return response.data
    },
    onSuccess: async (offerData) => {
      // Si hay imágenes, subirlas
      if (images.length > 0) {
        setUploadProgress('Subiendo imágenes...')
        try {
          for (let i = 0; i < images.length; i++) {
            const formData = new FormData()
            formData.append('file', images[i])

            // is_primary se envia como query parameter, no como form data
            const isPrimary = i === 0
            await apiClient.post(
              `/offers/${offerData.id}/upload-photo?is_primary=${isPrimary}`,
              formData,
              {
                headers: {
                  'Content-Type': 'multipart/form-data',
                },
              }
            )
          }
          setUploadProgress(null)
        } catch (err) {
          console.error('Error uploading images:', err)
          // Continuar aunque falle la subida de imágenes
        }
      }
      navigate(`/app/item/${offerData.id}`)
    },
    onError: (err: any) => {
      console.error('Error creating offer:', err)

      // Manejo de errores de validación 422
      if (err.response?.status === 422 && err.response?.data?.detail) {
        const detail = err.response.data.detail

        // Si detail es un array de errores de validación
        if (Array.isArray(detail)) {
          const errorMessages = detail.map((error: any) => {
            const field = error.loc?.[1] || error.loc?.[0] || 'campo'
            return `${field}: ${error.msg}`
          }).join(', ')
          setError(`Error de validación: ${errorMessages}`)
        }
        // Si detail es un string
        else if (typeof detail === 'string') {
          setError(detail)
        }
        // Otro formato
        else {
          setError('Error de validación. Verifica los campos del formulario.')
        }
      }
      // Otros errores
      else {
        setError(err.response?.data?.detail || err.message || 'Error al crear el objeto')
      }

      setUploadProgress(null)
    },
  })

  const onSubmit = (data: CreateItemFormData) => {
    createMutation.mutate({
      ...data,
      category_id: parseInt(data.category_id),
      location_id: parseInt(data.location_id),
    })
  }

  // Loading state para catálogos
  if (categoriesLoading || locationsLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Spinner size="lg" />
      </div>
    )
  }

  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      <Button variant="ghost" onClick={() => navigate(-1)} className="mb-6">
        <ArrowLeft className="w-4 h-4 mr-2" />
        Volver
      </Button>

      <h1 className="text-3xl font-bold text-text-primary mb-2">Publicar objeto</h1>
      <p className="text-text-secondary mb-8">Completa la información de tu objeto para intercambio</p>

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
                ...(categories || []).map((c) => ({ value: c.id.toString(), label: `${c.icon || '📦'} ${c.name}` })),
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

          <ImageUpload maxImages={5} onImagesChange={setImages} />

          {uploadProgress && (
            <div className="p-3 rounded-lg bg-primary-default/10 border border-primary-default text-primary-default text-sm">
              {uploadProgress}
            </div>
          )}

          {error && (
            <div className="p-3 rounded-lg bg-state-error/10 border border-state-error text-state-error text-sm">
              {error}
            </div>
          )}

          <div className="flex gap-4">
            <Button type="submit" className="flex-1" disabled={createMutation.isPending || !!uploadProgress}>
              {uploadProgress ? uploadProgress : createMutation.isPending ? 'Publicando...' : 'Publicar objeto'}
            </Button>
            <Button type="button" variant="secondary" onClick={() => navigate(-1)} disabled={createMutation.isPending || !!uploadProgress}>
              Cancelar
            </Button>
          </div>
        </form>
      </Card>
    </div>
  )
}
