import { useState, useEffect } from 'react'
import { Plus, Edit, Trash2, ToggleLeft, ToggleRight } from 'lucide-react'
import { apiClient } from '@/shared/api/client'
import { ENDPOINTS } from '@/shared/api/endpoints'
import { Spinner } from '@/shared/ui/Spinner'
import { Button } from '@/shared/ui/Button'
import { Input } from '@/shared/ui/Input'

interface Faculty {
  id: number
  name: string
  code: string
  is_active: boolean
}

export function FacultiesManagement() {
  const [faculties, setFaculties] = useState<Faculty[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [showForm, setShowForm] = useState(false)
  const [editingFaculty, setEditingFaculty] = useState<Faculty | null>(null)
  const [formData, setFormData] = useState({ name: '', code: '' })
  const [error, setError] = useState<string | null>(null)

  const fetchFaculties = async () => {
    try {
      setIsLoading(true)
      const { data } = await apiClient.get(`${ENDPOINTS.FACULTIES}?include_inactive=true`)
      setFaculties(data)
    } catch (err) {
      console.error('Error fetching faculties:', err)
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    fetchFaculties()
  }, [])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)
    setIsSubmitting(true)

    try {
      if (editingFaculty) {
        await apiClient.put(`${ENDPOINTS.FACULTIES}/${editingFaculty.id}`, formData)
      } else {
        await apiClient.post(ENDPOINTS.FACULTIES, formData)
      }
      await fetchFaculties()
      setShowForm(false)
      setEditingFaculty(null)
      setFormData({ name: '', code: '' })
    } catch (err: any) {
      setError(err.response?.data?.detail || 'Error al guardar')
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleEdit = (faculty: Faculty) => {
    setEditingFaculty(faculty)
    setFormData({ name: faculty.name, code: faculty.code })
    setShowForm(true)
  }

  const handleDelete = async (faculty: Faculty) => {
    if (!confirm(`Eliminar la facultad "${faculty.name}"?`)) return

    try {
      await apiClient.delete(`${ENDPOINTS.FACULTIES}/${faculty.id}`)
      await fetchFaculties()
    } catch (err: any) {
      alert(err.response?.data?.detail || 'Error al eliminar')
    }
  }

  const handleToggle = async (faculty: Faculty) => {
    try {
      await apiClient.patch(`${ENDPOINTS.FACULTIES}/${faculty.id}/toggle`)
      await fetchFaculties()
    } catch (err: any) {
      alert(err.response?.data?.detail || 'Error al cambiar estado')
    }
  }

  const handleCancel = () => {
    setShowForm(false)
    setEditingFaculty(null)
    setFormData({ name: '', code: '' })
    setError(null)
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-text-primary">Gestion de Facultades</h1>
          <p className="text-text-secondary">Administrar las facultades del sistema</p>
        </div>
        <Button onClick={() => setShowForm(true)}>
          <Plus size={16} className="mr-2" />
          Nueva Facultad
        </Button>
      </div>

      {/* Form */}
      {showForm && (
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <h2 className="text-lg font-semibold mb-4">
            {editingFaculty ? 'Editar Facultad' : 'Nueva Facultad'}
          </h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <Input
              label="Nombre"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              required
              placeholder="Ej: Facultad de Ingenieria"
            />
            <Input
              label="Codigo"
              value={formData.code}
              onChange={(e) => setFormData({ ...formData, code: e.target.value.toUpperCase() })}
              required
              placeholder="Ej: FING"
              maxLength={20}
            />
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
                <th className="px-4 py-3 text-left text-sm font-medium text-text-secondary">Codigo</th>
                <th className="px-4 py-3 text-left text-sm font-medium text-text-secondary">Estado</th>
                <th className="px-4 py-3 text-left text-sm font-medium text-text-secondary">Acciones</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {faculties.map((faculty) => (
                <tr key={faculty.id} className="hover:bg-gray-50">
                  <td className="px-4 py-3 text-sm">{faculty.id}</td>
                  <td className="px-4 py-3 font-medium">{faculty.name}</td>
                  <td className="px-4 py-3 text-sm text-text-secondary">{faculty.code}</td>
                  <td className="px-4 py-3">
                    <span className={`px-2 py-1 text-xs rounded-full ${
                      faculty.is_active ? 'bg-eco-soft text-eco-leaf' : 'bg-gray-100 text-gray-600'
                    }`}>
                      {faculty.is_active ? 'Activa' : 'Inactiva'}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => handleToggle(faculty)}
                        className="p-2 hover:bg-gray-100 rounded-lg"
                        title={faculty.is_active ? 'Desactivar' : 'Activar'}
                      >
                        {faculty.is_active ? (
                          <ToggleRight size={20} className="text-eco-leaf" />
                        ) : (
                          <ToggleLeft size={20} className="text-gray-400" />
                        )}
                      </button>
                      <button
                        onClick={() => handleEdit(faculty)}
                        className="p-2 hover:bg-gray-100 rounded-lg"
                        title="Editar"
                      >
                        <Edit size={18} className="text-primary" />
                      </button>
                      <button
                        onClick={() => handleDelete(faculty)}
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
