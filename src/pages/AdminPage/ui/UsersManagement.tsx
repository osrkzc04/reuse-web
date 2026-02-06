import { useState, useEffect } from 'react'
import { Search, ChevronLeft, ChevronRight, UserX, UserCheck, Shield } from 'lucide-react'
import { apiClient } from '@/shared/api/client'
import { ENDPOINTS } from '@/shared/api/endpoints'
import { Spinner } from '@/shared/ui/Spinner'
import { Button } from '@/shared/ui/Button'

interface AdminUser {
  id: string
  email: string
  full_name: string
  faculty_name: string | null
  role: string
  status: string
  sustainability_points: number
  level: number
  is_email_verified: boolean
  last_login: string | null
  created_at: string
  total_offers: number
  total_exchanges: number
}

interface UsersResponse {
  data: AdminUser[]
  total: number
  page: number
  per_page: number
}

const statusColors: Record<string, string> = {
  active: 'bg-eco-soft text-eco-leaf',
  suspended: 'bg-amber-100 text-amber-700',
  banned: 'bg-red-100 text-red-700',
  pending_verification: 'bg-blue-100 text-blue-700',
}

const statusLabels: Record<string, string> = {
  active: 'Activo',
  suspended: 'Suspendido',
  banned: 'Baneado',
  pending_verification: 'Pendiente',
}

const roleLabels: Record<string, string> = {
  estudiante: 'Estudiante',
  moderador: 'Moderador',
  administrador: 'Administrador',
}

export function UsersManagement() {
  const [users, setUsers] = useState<AdminUser[]>([])
  const [total, setTotal] = useState(0)
  const [page, setPage] = useState(1)
  const [perPage] = useState(10)
  const [isLoading, setIsLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState<string>('')
  const [roleFilter, setRoleFilter] = useState<string>('')
  const [selectedUser, setSelectedUser] = useState<AdminUser | null>(null)
  const [isUpdating, setIsUpdating] = useState(false)

  const fetchUsers = async () => {
    try {
      setIsLoading(true)
      const params = new URLSearchParams({
        page: page.toString(),
        per_page: perPage.toString(),
      })
      if (search) params.append('search', search)
      if (statusFilter) params.append('status', statusFilter)
      if (roleFilter) params.append('role', roleFilter)

      const { data } = await apiClient.get<UsersResponse>(`${ENDPOINTS.ADMIN_USERS}?${params}`)
      setUsers(data.data)
      setTotal(data.total)
    } catch (err) {
      console.error('Error fetching users:', err)
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    fetchUsers()
  }, [page, statusFilter, roleFilter])

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    setPage(1)
    fetchUsers()
  }

  const handleStatusChange = async (userId: string, newStatus: string) => {
    try {
      setIsUpdating(true)
      await apiClient.patch(ENDPOINTS.ADMIN_USER_STATUS(userId), { status: newStatus })
      await fetchUsers()
      setSelectedUser(null)
    } catch (err: any) {
      alert(err.response?.data?.detail || 'Error al actualizar status')
    } finally {
      setIsUpdating(false)
    }
  }

  const handleRoleChange = async (userId: string, newRole: string) => {
    try {
      setIsUpdating(true)
      await apiClient.patch(ENDPOINTS.ADMIN_USER_ROLE(userId), { role: newRole })
      await fetchUsers()
      setSelectedUser(null)
    } catch (err: any) {
      alert(err.response?.data?.detail || 'Error al actualizar rol')
    } finally {
      setIsUpdating(false)
    }
  }

  const totalPages = Math.ceil(total / perPage)

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-text-primary">Gestion de Usuarios</h1>
        <p className="text-text-secondary">Administrar usuarios del sistema</p>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
        <form onSubmit={handleSearch} className="flex flex-col md:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
            <input
              type="text"
              placeholder="Buscar por nombre o email..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50"
            />
          </div>
          <select
            value={statusFilter}
            onChange={(e) => { setStatusFilter(e.target.value); setPage(1) }}
            className="px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50"
          >
            <option value="">Todos los estados</option>
            <option value="active">Activos</option>
            <option value="suspended">Suspendidos</option>
            <option value="banned">Baneados</option>
            <option value="pending_verification">Pendientes</option>
          </select>
          <select
            value={roleFilter}
            onChange={(e) => { setRoleFilter(e.target.value); setPage(1) }}
            className="px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50"
          >
            <option value="">Todos los roles</option>
            <option value="estudiante">Estudiante</option>
            <option value="moderador">Moderador</option>
            <option value="administrador">Administrador</option>
          </select>
          <Button type="submit">Buscar</Button>
        </form>
      </div>

      {/* Table */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        {isLoading ? (
          <div className="flex justify-center py-10">
            <Spinner size="lg" />
          </div>
        ) : (
          <>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50 border-b border-gray-200">
                  <tr>
                    <th className="px-4 py-3 text-left text-sm font-medium text-text-secondary">Usuario</th>
                    <th className="px-4 py-3 text-left text-sm font-medium text-text-secondary">Facultad</th>
                    <th className="px-4 py-3 text-left text-sm font-medium text-text-secondary">Rol</th>
                    <th className="px-4 py-3 text-left text-sm font-medium text-text-secondary">Estado</th>
                    <th className="px-4 py-3 text-left text-sm font-medium text-text-secondary">Puntos</th>
                    <th className="px-4 py-3 text-left text-sm font-medium text-text-secondary">Ofertas</th>
                    <th className="px-4 py-3 text-left text-sm font-medium text-text-secondary">Acciones</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {users.map((user) => (
                    <tr key={user.id} className="hover:bg-gray-50">
                      <td className="px-4 py-3">
                        <div>
                          <p className="font-medium text-text-primary">{user.full_name}</p>
                          <p className="text-sm text-text-secondary">{user.email}</p>
                        </div>
                      </td>
                      <td className="px-4 py-3 text-sm text-text-secondary">
                        {user.faculty_name || '-'}
                      </td>
                      <td className="px-4 py-3">
                        <span className="text-sm">{roleLabels[user.role] || user.role}</span>
                      </td>
                      <td className="px-4 py-3">
                        <span className={`px-2 py-1 text-xs rounded-full ${statusColors[user.status]}`}>
                          {statusLabels[user.status] || user.status}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-sm">
                        {user.sustainability_points.toLocaleString()}
                      </td>
                      <td className="px-4 py-3 text-sm">
                        {user.total_offers}
                      </td>
                      <td className="px-4 py-3">
                        <button
                          onClick={() => setSelectedUser(user)}
                          className="text-primary hover:text-primary/80 text-sm font-medium"
                        >
                          Gestionar
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Pagination */}
            <div className="px-4 py-3 border-t border-gray-200 flex items-center justify-between">
              <p className="text-sm text-text-secondary">
                Mostrando {users.length} de {total} usuarios
              </p>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setPage(p => Math.max(1, p - 1))}
                  disabled={page === 1}
                  className="p-2 rounded-lg hover:bg-gray-100 disabled:opacity-50"
                >
                  <ChevronLeft size={20} />
                </button>
                <span className="text-sm">
                  Pagina {page} de {totalPages}
                </span>
                <button
                  onClick={() => setPage(p => Math.min(totalPages, p + 1))}
                  disabled={page === totalPages}
                  className="p-2 rounded-lg hover:bg-gray-100 disabled:opacity-50"
                >
                  <ChevronRight size={20} />
                </button>
              </div>
            </div>
          </>
        )}
      </div>

      {/* User Modal */}
      {selectedUser && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl max-w-md w-full p-6 space-y-4">
            <h2 className="text-xl font-bold">Gestionar Usuario</h2>
            <div className="space-y-2">
              <p><strong>Nombre:</strong> {selectedUser.full_name}</p>
              <p><strong>Email:</strong> {selectedUser.email}</p>
              <p><strong>Rol actual:</strong> {roleLabels[selectedUser.role]}</p>
              <p><strong>Estado actual:</strong> {statusLabels[selectedUser.status]}</p>
            </div>

            <div className="space-y-3 pt-4 border-t">
              <p className="font-medium">Cambiar Estado:</p>
              <div className="flex flex-wrap gap-2">
                {selectedUser.status !== 'active' && (
                  <Button
                    size="sm"
                    onClick={() => handleStatusChange(selectedUser.id, 'active')}
                    disabled={isUpdating}
                  >
                    <UserCheck size={16} className="mr-1" /> Activar
                  </Button>
                )}
                {selectedUser.status !== 'suspended' && (
                  <Button
                    size="sm"
                    variant="secondary"
                    onClick={() => handleStatusChange(selectedUser.id, 'suspended')}
                    disabled={isUpdating}
                  >
                    <UserX size={16} className="mr-1" /> Suspender
                  </Button>
                )}
                {selectedUser.status !== 'banned' && (
                  <Button
                    size="sm"
                    variant="secondary"
                    onClick={() => handleStatusChange(selectedUser.id, 'banned')}
                    disabled={isUpdating}
                    className="!bg-red-100 !text-red-700 hover:!bg-red-200"
                  >
                    <UserX size={16} className="mr-1" /> Banear
                  </Button>
                )}
              </div>
            </div>

            <div className="space-y-3 pt-4 border-t">
              <p className="font-medium">Cambiar Rol:</p>
              <div className="flex flex-wrap gap-2">
                {['estudiante', 'moderador', 'administrador'].map((role) => (
                  selectedUser.role !== role && (
                    <Button
                      key={role}
                      size="sm"
                      variant="secondary"
                      onClick={() => handleRoleChange(selectedUser.id, role)}
                      disabled={isUpdating}
                    >
                      <Shield size={16} className="mr-1" /> {roleLabels[role]}
                    </Button>
                  )
                ))}
              </div>
            </div>

            <div className="pt-4 flex justify-end">
              <Button variant="secondary" onClick={() => setSelectedUser(null)}>
                Cerrar
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
