import { useState, useEffect } from 'react'
import { Plus, Edit, Trash2, ToggleLeft, ToggleRight } from 'lucide-react'
import { apiClient } from '@/shared/api/client'
import { ENDPOINTS } from '@/shared/api/endpoints'
import { Spinner } from '@/shared/ui/Spinner'
import { Button } from '@/shared/ui/Button'
import { Input } from '@/shared/ui/Input'

interface Category {
  id: number
  name: string
  description: string | null
  parent_id: number | null
  icon: string | null
  is_active: boolean
}

export function CategoriesManagement() {
  const [categories, setCategories] = useState<Category[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [showForm, setShowForm] = useState(false)
  const [editingCategory, setEditingCategory] = useState<Category | null>(null)
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    parent_id: '',
    icon: ''
  })
  const [error, setError] = useState<string | null>(null)

  const fetchCategories = async () => {
    try {
      setIsLoading(true)
      const { data } = await apiClient.get(`${ENDPOINTS.CATEGORIES}?include_inactive=true`)
      setCategories(data)
    } catch (err) {
      console.error('Error fetching categories:', err)
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    fetchCategories()
  }, [])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)
    setIsSubmitting(true)

    const payload = {
      name: formData.name,
      description: formData.description || null,
      parent_id: formData.parent_id ? parseInt(formData.parent_id) : null,
      icon: formData.icon || null
    }

    try {
      if (editingCategory) {
        await apiClient.put(`${ENDPOINTS.CATEGORIES}/${editingCategory.id}`, payload)
      } else {
        await apiClient.post(ENDPOINTS.CATEGORIES, payload)
      }
      await fetchCategories()
      handleCancel()
    } catch (err: any) {
      setError(err.response?.data?.detail || 'Error al guardar')
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleEdit = (category: Category) => {
    setEditingCategory(category)
    setFormData({
      name: category.name,
      description: category.description || '',
      parent_id: category.parent_id?.toString() || '',
      icon: category.icon || ''
    })
    setShowForm(true)
  }

  const handleDelete = async (category: Category) => {
    if (!confirm(`Eliminar la categoria "${category.name}"?`)) return

    try {
      await apiClient.delete(`${ENDPOINTS.CATEGORIES}/${category.id}`)
      await fetchCategories()
    } catch (err: any) {
      alert(err.response?.data?.detail || 'Error al eliminar')
    }
  }

  const handleToggle = async (category: Category) => {
    try {
      await apiClient.patch(`${ENDPOINTS.CATEGORIES}/${category.id}/toggle`)
      await fetchCategories()
    } catch (err: any) {
      alert(err.response?.data?.detail || 'Error al cambiar estado')
    }
  }

  const handleCancel = () => {
    setShowForm(false)
    setEditingCategory(null)
    setFormData({ name: '', description: '', parent_id: '', icon: '' })
    setError(null)
  }

  // Get parent category name
  const getParentName = (parentId: number | null) => {
    if (!parentId) return '-'
    const parent = categories.find(c => c.id === parentId)
    return parent?.name || '-'
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-text-primary">Gestion de Categorias</h1>
          <p className="text-text-secondary">Administrar las categorias de ofertas</p>
        </div>
        <Button onClick={() => setShowForm(true)}>
          <Plus size={16} className="mr-2" />
          Nueva Categoria
        </Button>
      </div>

      {/* Form */}
      {showForm && (
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <h2 className="text-lg font-semibold mb-4">
            {editingCategory ? 'Editar Categoria' : 'Nueva Categoria'}
          </h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <Input
              label="Nombre"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              required
              placeholder="Ej: Electronica"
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
                placeholder="Descripcion opcional..."
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-text-primary mb-1">
                Categoria Padre
              </label>
              <select
                value={formData.parent_id}
                onChange={(e) => setFormData({ ...formData, parent_id: e.target.value })}
                className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50"
              >
                <option value="">Sin categoria padre (raiz)</option>
                {categories
                  .filter(c => c.id !== editingCategory?.id)
                  .map(c => (
                    <option key={c.id} value={c.id}>{c.name}</option>
                  ))
                }
              </select>
            </div>
            <Input
              label="Icono (opcional)"
              value={formData.icon}
              onChange={(e) => setFormData({ ...formData, icon: e.target.value })}
              placeholder="Ej: laptop"
              maxLength={50}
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
                <th className="px-4 py-3 text-left text-sm font-medium text-text-secondary">Padre</th>
                <th className="px-4 py-3 text-left text-sm font-medium text-text-secondary">Icono</th>
                <th className="px-4 py-3 text-left text-sm font-medium text-text-secondary">Estado</th>
                <th className="px-4 py-3 text-left text-sm font-medium text-text-secondary">Acciones</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {categories.map((category) => (
                <tr key={category.id} className="hover:bg-gray-50">
                  <td className="px-4 py-3 text-sm">{category.id}</td>
                  <td className="px-4 py-3">
                    <div>
                      <p className="font-medium">{category.name}</p>
                      {category.description && (
                        <p className="text-sm text-text-secondary line-clamp-1">{category.description}</p>
                      )}
                    </div>
                  </td>
                  <td className="px-4 py-3 text-sm text-text-secondary">
                    {getParentName(category.parent_id)}
                  </td>
                  <td className="px-4 py-3 text-sm text-text-secondary">{category.icon || '-'}</td>
                  <td className="px-4 py-3">
                    <span className={`px-2 py-1 text-xs rounded-full ${
                      category.is_active ? 'bg-eco-soft text-eco-leaf' : 'bg-gray-100 text-gray-600'
                    }`}>
                      {category.is_active ? 'Activa' : 'Inactiva'}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => handleToggle(category)}
                        className="p-2 hover:bg-gray-100 rounded-lg"
                        title={category.is_active ? 'Desactivar' : 'Activar'}
                      >
                        {category.is_active ? (
                          <ToggleRight size={20} className="text-eco-leaf" />
                        ) : (
                          <ToggleLeft size={20} className="text-gray-400" />
                        )}
                      </button>
                      <button
                        onClick={() => handleEdit(category)}
                        className="p-2 hover:bg-gray-100 rounded-lg"
                        title="Editar"
                      >
                        <Edit size={18} className="text-primary" />
                      </button>
                      <button
                        onClick={() => handleDelete(category)}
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
