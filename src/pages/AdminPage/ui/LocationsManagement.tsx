import { useState, useEffect } from 'react'
import { Plus, Edit, Trash2, ToggleLeft, ToggleRight, MapPin } from 'lucide-react'
import { apiClient } from '@/shared/api/client'
import { ENDPOINTS } from '@/shared/api/endpoints'
import { Spinner } from '@/shared/ui/Spinner'
import { Button } from '@/shared/ui/Button'
import { Input } from '@/shared/ui/Input'

interface Location {
  id: number
  name: string
  description: string | null
  latitude: number | null
  longitude: number | null
  is_active: boolean
}

export function LocationsManagement() {
  const [locations, setLocations] = useState<Location[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [showForm, setShowForm] = useState(false)
  const [editingLocation, setEditingLocation] = useState<Location | null>(null)
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    latitude: '',
    longitude: ''
  })
  const [error, setError] = useState<string | null>(null)

  const fetchLocations = async () => {
    try {
      setIsLoading(true)
      const { data } = await apiClient.get(`${ENDPOINTS.LOCATIONS}?include_inactive=true`)
      setLocations(data)
    } catch (err) {
      console.error('Error fetching locations:', err)
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    fetchLocations()
  }, [])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)
    setIsSubmitting(true)

    const payload = {
      name: formData.name,
      description: formData.description || null,
      latitude: formData.latitude ? parseFloat(formData.latitude) : null,
      longitude: formData.longitude ? parseFloat(formData.longitude) : null
    }

    try {
      if (editingLocation) {
        await apiClient.put(`${ENDPOINTS.LOCATIONS}/${editingLocation.id}`, payload)
      } else {
        await apiClient.post(ENDPOINTS.LOCATIONS, payload)
      }
      await fetchLocations()
      handleCancel()
    } catch (err: any) {
      setError(err.response?.data?.detail || 'Error al guardar')
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleEdit = (location: Location) => {
    setEditingLocation(location)
    setFormData({
      name: location.name,
      description: location.description || '',
      latitude: location.latitude?.toString() || '',
      longitude: location.longitude?.toString() || ''
    })
    setShowForm(true)
  }

  const handleDelete = async (location: Location) => {
    if (!confirm(`Eliminar la ubicacion "${location.name}"?`)) return

    try {
      await apiClient.delete(`${ENDPOINTS.LOCATIONS}/${location.id}`)
      await fetchLocations()
    } catch (err: any) {
      alert(err.response?.data?.detail || 'Error al eliminar')
    }
  }

  const handleToggle = async (location: Location) => {
    try {
      await apiClient.patch(`${ENDPOINTS.LOCATIONS}/${location.id}/toggle`)
      await fetchLocations()
    } catch (err: any) {
      alert(err.response?.data?.detail || 'Error al cambiar estado')
    }
  }

  const handleCancel = () => {
    setShowForm(false)
    setEditingLocation(null)
    setFormData({ name: '', description: '', latitude: '', longitude: '' })
    setError(null)
  }

  const openInMaps = (location: Location) => {
    if (location.latitude && location.longitude) {
      window.open(
        `https://www.google.com/maps?q=${location.latitude},${location.longitude}`,
        '_blank'
      )
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-text-primary">Gestion de Ubicaciones</h1>
          <p className="text-text-secondary">Administrar los puntos de encuentro del campus</p>
        </div>
        <Button onClick={() => setShowForm(true)}>
          <Plus size={16} className="mr-2" />
          Nueva Ubicacion
        </Button>
      </div>

      {/* Form */}
      {showForm && (
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <h2 className="text-lg font-semibold mb-4">
            {editingLocation ? 'Editar Ubicacion' : 'Nueva Ubicacion'}
          </h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <Input
              label="Nombre"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              required
              placeholder="Ej: Biblioteca Central"
            />
            <div>
              <label className="block text-sm font-medium text-text-primary mb-1">
                Descripcion
              </label>
              <textarea
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50"
                rows={3}
                placeholder="Descripcion opcional del punto de encuentro..."
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <Input
                label="Latitud"
                type="number"
                step="any"
                value={formData.latitude}
                onChange={(e) => setFormData({ ...formData, latitude: e.target.value })}
                placeholder="Ej: -0.2299"
              />
              <Input
                label="Longitud"
                type="number"
                step="any"
                value={formData.longitude}
                onChange={(e) => setFormData({ ...formData, longitude: e.target.value })}
                placeholder="Ej: -78.5249"
              />
            </div>
            {error && (
              <p className="text-sm text-state-error">{error}</p>
            )}
            <div className="flex gap-2">
              <Button type="submit" disabled={isSubmitting}>
                {isSubmitting ? 'Guardando...' : 'Guardar'}
              </Button>
              <Button type="button" variant="secondary" onClick={handleCancel}>
                Cancelar
              </Button>
            </div>
          </form>
        </div>
      )}

      {/* Table */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        {isLoading ? (
          <div className="flex justify-center py-10">
            <Spinner size="lg" />
          </div>
        ) : (
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-4 py-3 text-left text-sm font-medium text-text-secondary">ID</th>
                <th className="px-4 py-3 text-left text-sm font-medium text-text-secondary">Nombre</th>
                <th className="px-4 py-3 text-left text-sm font-medium text-text-secondary">Coordenadas</th>
                <th className="px-4 py-3 text-left text-sm font-medium text-text-secondary">Estado</th>
                <th className="px-4 py-3 text-left text-sm font-medium text-text-secondary">Acciones</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {locations.map((location) => (
                <tr key={location.id} className="hover:bg-gray-50">
                  <td className="px-4 py-3 text-sm">{location.id}</td>
                  <td className="px-4 py-3">
                    <div>
                      <p className="font-medium">{location.name}</p>
                      {location.description && (
                        <p className="text-sm text-text-secondary line-clamp-1">{location.description}</p>
                      )}
                    </div>
                  </td>
                  <td className="px-4 py-3 text-sm text-text-secondary">
                    {location.latitude && location.longitude ? (
                      <button
                        onClick={() => openInMaps(location)}
                        className="flex items-center gap-1 text-primary hover:underline"
                      >
                        <MapPin size={14} />
                        {location.latitude.toFixed(4)}, {location.longitude.toFixed(4)}
                      </button>
                    ) : (
                      '-'
                    )}
                  </td>
                  <td className="px-4 py-3">
                    <span className={`px-2 py-1 text-xs rounded-full ${
                      location.is_active ? 'bg-eco-soft text-eco-leaf' : 'bg-gray-100 text-gray-600'
                    }`}>
                      {location.is_active ? 'Activa' : 'Inactiva'}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => handleToggle(location)}
                        className="p-2 hover:bg-gray-100 rounded-lg"
                        title={location.is_active ? 'Desactivar' : 'Activar'}
                      >
                        {location.is_active ? (
                          <ToggleRight size={20} className="text-eco-leaf" />
                        ) : (
                          <ToggleLeft size={20} className="text-gray-400" />
                        )}
                      </button>
                      <button
                        onClick={() => handleEdit(location)}
                        className="p-2 hover:bg-gray-100 rounded-lg"
                        title="Editar"
                      >
                        <Edit size={18} className="text-primary" />
                      </button>
                      <button
                        onClick={() => handleDelete(location)}
                        className="p-2 hover:bg-gray-100 rounded-lg"
                        title="Eliminar"
                      >
                        <Trash2 size={18} className="text-red-500" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  )
}
