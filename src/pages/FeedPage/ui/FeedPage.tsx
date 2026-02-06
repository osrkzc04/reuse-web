import { useState } from 'react'
import { useOffers } from '@/entities/offer/api/getOffers'
import { OfferCard } from '@/entities/offer/ui/OfferCard'
import { Select } from '@/shared/ui/Select'
import { Skeleton } from '@/shared/ui/Skeleton'
import { useCategories } from '@/shared/api/catalogs'
import { SlidersHorizontal } from 'lucide-react'
import { Button } from '@/shared/ui/Button'
import { useNavigate } from 'react-router-dom'

export default function FeedPage() {
  const navigate = useNavigate()
  const [categoryId, setCategoryId] = useState('')
  const { data: categories } = useCategories()

  const { data, isLoading, error } = useOffers({
    category_id: categoryId ? parseInt(categoryId) : undefined,
  })

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-text-primary mb-2">Explorar objetos</h1>
          <p className="text-text-secondary">Descubre artículos disponibles para intercambio</p>
        </div>
        <Button onClick={() => navigate('/app/item/create')}>Publicar objeto</Button>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-2xl border border-border p-6 mb-8">
        <div className="flex items-center gap-2 mb-4">
          <SlidersHorizontal className="w-5 h-5 text-text-secondary" />
          <h2 className="font-semibold text-text-primary">Filtros</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Select
            options={[
              { value: '', label: 'Todas las categorías' },
              ...(categories || []).map((c) => ({ value: c.id.toString(), label: `${c.icon || '📦'} ${c.name}` })),
            ]}
            value={categoryId}
            onChange={(e) => setCategoryId(e.target.value)}
          />
        </div>
      </div>

      {/* Results */}
      {isLoading && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {Array.from({ length: 8 }).map((_, i) => (
            <div key={i}>
              <Skeleton className="aspect-square mb-4" />
              <Skeleton className="h-4 mb-2" />
              <Skeleton className="h-4 w-2/3" />
            </div>
          ))}
        </div>
      )}

      {error && (
        <div className="text-center py-12">
          <p className="text-state-error mb-4">Error al cargar las ofertas</p>
          <Button onClick={() => window.location.reload()}>Reintentar</Button>
        </div>
      )}

      {data && data.items.length === 0 && (
        <div className="text-center py-12">
          <p className="text-text-secondary mb-4">No se encontraron resultados</p>
          <Button onClick={() => setCategoryId('')}>
            Limpiar filtros
          </Button>
        </div>
      )}

      {data && data.items.length > 0 && (
        <>
          <div className="flex items-center justify-between mb-4">
            <p className="text-sm text-text-secondary">{data.total} resultados encontrados</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {data.items.map((offer) => (
              <OfferCard key={offer.id} offer={offer} />
            ))}
          </div>
        </>
      )}
    </div>
  )
}
