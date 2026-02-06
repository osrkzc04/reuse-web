import { Link } from 'react-router-dom'
import { Card } from '@/shared/ui/Card'
import { Badge } from '@/shared/ui/Badge'
import { Avatar } from '@/shared/ui/Avatar'
import { MapPin, Heart } from 'lucide-react'
import { Offer, OfferStatus } from '../model/types'
import { formatRelativeTime } from '@/shared/lib/date'
import { useCategories } from '@/shared/api/catalogs'

interface OfferCardProps {
  offer: Offer
  showStatus?: boolean
}

// Configuración de estados
const STATUS_CONFIG: Record<OfferStatus, { label: string; className: string }> = {
  active: { label: 'Disponible', className: 'bg-green-100 text-green-800' },
  reserved: { label: 'Reservado', className: 'bg-yellow-100 text-yellow-800' },
  completed: { label: 'Intercambiado', className: 'bg-blue-100 text-blue-800' },
  cancelled: { label: 'Cancelado', className: 'bg-red-100 text-red-800' },
  flagged: { label: 'En revisión', className: 'bg-orange-100 text-orange-800' },
}

export function OfferCard({ offer, showStatus = false }: OfferCardProps) {
  const { data: categories } = useCategories()
  const categoryIcon = categories?.find((c) => c.id === offer.category_id)?.icon || '📦'
  const statusConfig = STATUS_CONFIG[offer.status] || STATUS_CONFIG.active

  return (
    <Link to={`/app/item/${offer.id}`}>
      <Card className="p-0 overflow-hidden hover:shadow-md transition-shadow cursor-pointer group">
        <div className="relative aspect-square overflow-hidden bg-slate-100">
          {offer.images[0] ? (
            <img
              src={offer.images[0]}
              alt={offer.title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-6xl">{categoryIcon}</div>
          )}

          {/* Status badge en la esquina superior derecha */}
          {showStatus && (
            <span className={`absolute top-2 right-2 px-2 py-1 rounded-full text-xs font-medium ${statusConfig.className}`}>
              {statusConfig.label}
            </span>
          )}

          {/* Overlay para estados no disponibles (solo si no se muestra el badge) */}
          {!showStatus && offer.status !== 'active' && (
            <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
              <Badge variant="default" className="bg-white/90 text-text-primary">
                {statusConfig.label}
              </Badge>
            </div>
          )}
        </div>

        <div className="p-4">
          <div className="flex items-start justify-between mb-2">
            <h3 className="font-semibold text-text-primary line-clamp-2 flex-1">{offer.title}</h3>
            {offer.is_interested && <Heart className="w-5 h-5 text-state-error fill-current flex-shrink-0 ml-2" />}
          </div>

          <p className="text-sm text-text-secondary line-clamp-2 mb-3">{offer.description}</p>

          <div className="flex items-center gap-2 flex-wrap mb-3">
            <Badge variant="eco" className="text-xs">
              {categoryIcon} {offer.category_name}
            </Badge>
            <Badge variant="default" className="text-xs capitalize">
              {offer.condition}
            </Badge>
          </div>

          <div className="flex items-center justify-between text-xs text-text-secondary">
            <div className="flex items-center gap-2">
              <Avatar src={offer.owner_avatar} alt={offer.owner_name} size="sm" />
              <span>{offer.owner_name}</span>
            </div>
            {offer.location_name && (
              <div className="flex items-center gap-1">
                <MapPin className="w-3 h-3" />
                <span>{offer.location_name}</span>
              </div>
            )}
          </div>

          <div className="mt-2 text-xs text-text-secondary">{formatRelativeTime(offer.created_at)}</div>
        </div>
      </Card>
    </Link>
  )
}
