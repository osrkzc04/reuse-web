import { useState, useEffect } from 'react'
import { Search, ChevronLeft, ChevronRight, Eye, Ban, CheckCircle } from 'lucide-react'
import { apiClient } from '@/shared/api/client'
import { ENDPOINTS } from '@/shared/api/endpoints'
import { Spinner } from '@/shared/ui/Spinner'
import { Button } from '@/shared/ui/Button'

interface AdminOffer {
  id: string
  title: string
  description: string
  status: string
  condition: string
  credits_value: number
  views_count: number
  interests_count: number
  is_featured: boolean
  created_at: string
  owner_id: string
  owner_name: string
  owner_email: string
  category_id: number
  category_name: string
  location_name: string | null
  primary_photo_url: string | null
}

interface OffersResponse {
  data: AdminOffer[]
  total: number
  page: number
  per_page: number
}

const statusColors: Record<string, string> = {
  active: 'bg-eco-soft text-eco-leaf',
  reserved: 'bg-blue-100 text-blue-700',
  completed: 'bg-gray-100 text-gray-700',
  cancelled: 'bg-red-100 text-red-700',
  flagged: 'bg-amber-100 text-amber-700',
}

const statusLabels: Record<string, string> = {
  active: 'Activa',
  reserved: 'Reservada',
  completed: 'Completada',
  cancelled: 'Cancelada',
  flagged: 'Reportada',
}

export function OffersManagement() {
  const [offers, setOffers] = useState<AdminOffer[]>([])
  const [total, setTotal] = useState(0)
  const [page, setPage] = useState(1)
  const [perPage] = useState(10)
  const [isLoading, setIsLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState<string>('')
  const [selectedOffer, setSelectedOffer] = useState<AdminOffer | null>(null)
  const [isUpdating, setIsUpdating] = useState(false)

  const fetchOffers = async () => {
    try {
      setIsLoading(true)
      const params = new URLSearchParams({
        page: page.toString(),
        per_page: perPage.toString(),
      })
      if (search) params.append('search', search)
      if (statusFilter) params.append('status', statusFilter)

      const { data } = await apiClient.get<OffersResponse>(`${ENDPOINTS.ADMIN_OFFERS}?${params}`)
      setOffers(data.data)
      setTotal(data.total)
    } catch (err) {
      console.error('Error fetching offers:', err)
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    fetchOffers()
  }, [page, statusFilter])

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    setPage(1)
    fetchOffers()
  }

  const handleStatusChange = async (offerId: string, newStatus: string) => {
    try {
      setIsUpdating(true)
      await apiClient.patch(ENDPOINTS.ADMIN_OFFER_STATUS(offerId), { status: newStatus })
      await fetchOffers()
      setSelectedOffer(null)
    } catch (err: any) {
      alert(err.response?.data?.detail || 'Error al actualizar status')
    } finally {
      setIsUpdating(false)
    }
  }

  const totalPages = Math.ceil(total / perPage)

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-text-primary">Gestion de Publicaciones</h1>
        <p className="text-text-secondary">Administrar ofertas del sistema</p>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
        <form onSubmit={handleSearch} className="flex flex-col md:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
            <input
              type="text"
              placeholder="Buscar por titulo..."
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
            <option value="active">Activas</option>
            <option value="reserved">Reservadas</option>
            <option value="completed">Completadas</option>
            <option value="cancelled">Canceladas</option>
            <option value="flagged">Reportadas</option>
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
                    <th className="px-4 py-3 text-left text-sm font-medium text-text-secondary">Oferta</th>
                    <th className="px-4 py-3 text-left text-sm font-medium text-text-secondary">Propietario</th>
                    <th className="px-4 py-3 text-left text-sm font-medium text-text-secondary">Categoria</th>
                    <th className="px-4 py-3 text-left text-sm font-medium text-text-secondary">Estado</th>
                    <th className="px-4 py-3 text-left text-sm font-medium text-text-secondary">Creditos</th>
                    <th className="px-4 py-3 text-left text-sm font-medium text-text-secondary">Vistas</th>
                    <th className="px-4 py-3 text-left text-sm font-medium text-text-secondary">Acciones</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {offers.map((offer) => (
                    <tr key={offer.id} className="hover:bg-gray-50">
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-3">
                          {offer.primary_photo_url ? (
                            <img
                              src={offer.primary_photo_url}
                              alt={offer.title}
                              className="w-12 h-12 rounded-lg object-cover"
                            />
                          ) : (
                            <div className="w-12 h-12 rounded-lg bg-gray-100 flex items-center justify-center">
                              <Eye size={20} className="text-gray-400" />
                            </div>
                          )}
                          <div>
                            <p className="font-medium text-text-primary line-clamp-1">{offer.title}</p>
                            <p className="text-xs text-text-secondary">{offer.condition}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        <div>
                          <p className="text-sm text-text-primary">{offer.owner_name}</p>
                          <p className="text-xs text-text-secondary">{offer.owner_email}</p>
                        </div>
                      </td>
                      <td className="px-4 py-3 text-sm text-text-secondary">
                        {offer.category_name}
                      </td>
                      <td className="px-4 py-3">
                        <span className={`px-2 py-1 text-xs rounded-full ${statusColors[offer.status]}`}>
                          {statusLabels[offer.status] || offer.status}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-sm font-medium">
                        {offer.credits_value}
                      </td>
                      <td className="px-4 py-3 text-sm text-text-secondary">
                        {offer.views_count}
                      </td>
                      <td className="px-4 py-3">
                        <button
                          onClick={() => setSelectedOffer(offer)}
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
                Mostrando {offers.length} de {total} ofertas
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

      {/* Offer Modal */}
      {selectedOffer && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl max-w-lg w-full p-6 space-y-4">
            <h2 className="text-xl font-bold">Gestionar Publicacion</h2>
            <div className="space-y-2">
              <p><strong>Titulo:</strong> {selectedOffer.title}</p>
              <p><strong>Propietario:</strong> {selectedOffer.owner_name}</p>
              <p><strong>Categoria:</strong> {selectedOffer.category_name}</p>
              <p><strong>Estado actual:</strong> {statusLabels[selectedOffer.status]}</p>
              <p><strong>Creditos:</strong> {selectedOffer.credits_value}</p>
              <p className="text-sm text-text-secondary line-clamp-3">
                <strong>Descripcion:</strong> {selectedOffer.description}
              </p>
            </div>

            <div className="space-y-3 pt-4 border-t">
              <p className="font-medium">Cambiar Estado:</p>
              <div className="flex flex-wrap gap-2">
                {selectedOffer.status !== 'active' && (
                  <Button
                    size="sm"
                    onClick={() => handleStatusChange(selectedOffer.id, 'active')}
                    disabled={isUpdating}
                  >
                    <CheckCircle size={16} className="mr-1" /> Activar
                  </Button>
                )}
                {selectedOffer.status !== 'cancelled' && (
                  <Button
                    size="sm"
                    variant="secondary"
                    onClick={() => handleStatusChange(selectedOffer.id, 'cancelled')}
                    disabled={isUpdating}
                  >
                    <Ban size={16} className="mr-1" /> Cancelar
                  </Button>
                )}
                {selectedOffer.status !== 'flagged' && (
                  <Button
                    size="sm"
                    variant="secondary"
                    onClick={() => handleStatusChange(selectedOffer.id, 'flagged')}
                    disabled={isUpdating}
                    className="!bg-amber-100 !text-amber-700 hover:!bg-amber-200"
                  >
                    <Ban size={16} className="mr-1" /> Marcar Reportada
                  </Button>
                )}
              </div>
            </div>

            <div className="pt-4 flex justify-end gap-2">
              <Button
                variant="secondary"
                onClick={() => window.open(`/app/item/${selectedOffer.id}`, '_blank')}
              >
                <Eye size={16} className="mr-1" /> Ver Oferta
              </Button>
              <Button variant="secondary" onClick={() => setSelectedOffer(null)}>
                Cerrar
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
