import { useState, useEffect } from 'react'
import { Users, Package, ArrowRightLeft, TrendingUp, AlertTriangle } from 'lucide-react'
import { apiClient } from '@/shared/api/client'
import { ENDPOINTS } from '@/shared/api/endpoints'
import { Spinner } from '@/shared/ui/Spinner'

interface DashboardStats {
  total_active_users: number
  pending_verification_users: number
  new_users_week: number
  new_users_month: number
  total_active_offers: number
  flagged_offers: number
  new_offers_week: number
  total_completed_exchanges: number
  pending_exchanges: number
  disputed_exchanges: number
  exchanges_completed_week: number
  pending_flags: number
  total_credits_issued: number
  total_sustainability_points: number
}

interface StatCardProps {
  title: string
  value: number | string
  icon: typeof Users
  color: 'primary' | 'success' | 'warning' | 'error'
  subtitle?: string
}

function StatCard({ title, value, icon: Icon, color, subtitle }: StatCardProps) {
  const colorClasses = {
    primary: 'bg-primary/10 text-primary',
    success: 'bg-eco-soft text-eco-leaf',
    warning: 'bg-amber-100 text-amber-600',
    error: 'bg-red-100 text-red-600',
  }

  return (
    <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm text-text-secondary">{title}</p>
          <p className="text-2xl font-bold mt-1">{value.toLocaleString()}</p>
          {subtitle && (
            <p className="text-xs text-text-secondary mt-1">{subtitle}</p>
          )}
        </div>
        <div className={`p-3 rounded-lg ${colorClasses[color]}`}>
          <Icon size={24} />
        </div>
      </div>
    </div>
  )
}

export function AdminDashboard() {
  const [stats, setStats] = useState<DashboardStats | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchStats = async () => {
      try {
        setIsLoading(true)
        const { data } = await apiClient.get(ENDPOINTS.STATS_DASHBOARD)
        setStats(data)
      } catch (err: any) {
        setError(err.response?.data?.detail || 'Error al cargar estadisticas')
      } finally {
        setIsLoading(false)
      }
    }

    fetchStats()
  }, [])

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-20">
        <Spinner size="lg" />
      </div>
    )
  }

  if (error) {
    return (
      <div className="text-center py-20">
        <p className="text-state-error">{error}</p>
      </div>
    )
  }

  if (!stats) {
    return null
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-text-primary">Dashboard</h1>
        <p className="text-text-secondary">Resumen general del sistema</p>
      </div>

      {/* Alertas */}
      {(stats.pending_flags > 0 || stats.disputed_exchanges > 0) && (
        <div className="bg-amber-50 border border-amber-200 rounded-xl p-4">
          <div className="flex items-center gap-2 text-amber-700">
            <AlertTriangle size={20} />
            <span className="font-medium">Requiere atencion</span>
          </div>
          <div className="mt-2 text-sm text-amber-600 space-y-1">
            {stats.pending_flags > 0 && (
              <p>{stats.pending_flags} reportes pendientes de revision</p>
            )}
            {stats.disputed_exchanges > 0 && (
              <p>{stats.disputed_exchanges} intercambios en disputa</p>
            )}
          </div>
        </div>
      )}

      {/* Stats Grid - Usuarios */}
      <div>
        <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
          <Users size={20} className="text-primary" />
          Usuarios
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard
            title="Usuarios Activos"
            value={stats.total_active_users}
            icon={Users}
            color="primary"
          />
          <StatCard
            title="Pendientes Verificacion"
            value={stats.pending_verification_users}
            icon={Users}
            color="warning"
          />
          <StatCard
            title="Nuevos (Semana)"
            value={stats.new_users_week}
            icon={TrendingUp}
            color="success"
          />
          <StatCard
            title="Nuevos (Mes)"
            value={stats.new_users_month}
            icon={TrendingUp}
            color="success"
          />
        </div>
      </div>

      {/* Stats Grid - Ofertas */}
      <div>
        <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
          <Package size={20} className="text-primary" />
          Publicaciones
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <StatCard
            title="Ofertas Activas"
            value={stats.total_active_offers}
            icon={Package}
            color="primary"
          />
          <StatCard
            title="Nuevas (Semana)"
            value={stats.new_offers_week}
            icon={TrendingUp}
            color="success"
          />
          <StatCard
            title="Reportadas"
            value={stats.flagged_offers}
            icon={AlertTriangle}
            color={stats.flagged_offers > 0 ? 'error' : 'success'}
          />
        </div>
      </div>

      {/* Stats Grid - Intercambios */}
      <div>
        <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
          <ArrowRightLeft size={20} className="text-primary" />
          Intercambios
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard
            title="Completados (Total)"
            value={stats.total_completed_exchanges}
            icon={ArrowRightLeft}
            color="success"
          />
          <StatCard
            title="Completados (Semana)"
            value={stats.exchanges_completed_week}
            icon={TrendingUp}
            color="success"
          />
          <StatCard
            title="Pendientes"
            value={stats.pending_exchanges}
            icon={ArrowRightLeft}
            color="warning"
          />
          <StatCard
            title="En Disputa"
            value={stats.disputed_exchanges}
            icon={AlertTriangle}
            color={stats.disputed_exchanges > 0 ? 'error' : 'success'}
          />
        </div>
      </div>

      {/* Stats Grid - Gamificacion */}
      <div>
        <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
          <TrendingUp size={20} className="text-primary" />
          Gamificacion
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <StatCard
            title="Creditos Emitidos"
            value={stats.total_credits_issued}
            icon={TrendingUp}
            color="primary"
          />
          <StatCard
            title="Puntos Sostenibilidad"
            value={stats.total_sustainability_points}
            icon={TrendingUp}
            color="success"
          />
        </div>
      </div>
    </div>
  )
}
