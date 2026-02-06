import { Link, useLocation } from 'react-router-dom'
import { useAuth } from '@/shared/hooks/useAuth'
import { Avatar } from '@/shared/ui/Avatar'
import { Badge } from '@/shared/ui/Badge'
import {
  Leaf,
  Home,
  Plus,
  MessageSquare,
  Trophy,
  Target,
  Bell,
  LogOut,
  Settings,
  User,
  Package,
  Shield,
} from 'lucide-react'
import { useState } from 'react'
import { cn } from '@/shared/lib/cn'
import { useQuery } from '@tanstack/react-query'
import { apiClient } from '@/shared/api/client'
import { ENDPOINTS } from '@/shared/api/endpoints'
import { QUERY_KEYS } from '@/shared/config/constants'

export function NavbarAuth() {
  const { user, logout } = useAuth()
  const location = useLocation()
  const [showDropdown, setShowDropdown] = useState(false)

  const isAdmin = user?.role === 'administrador' || user?.role === 'moderador'

  // Obtener contador de notificaciones no leídas
  const { data: unreadCount } = useQuery({
    queryKey: [QUERY_KEYS.NOTIFICATIONS, 'unread-count'],
    queryFn: async () => {
      const { data } = await apiClient.get<{ count: number }>(ENDPOINTS.NOTIFICATIONS_UNREAD)
      return data.count
    },
    refetchInterval: 30000,
  })

  // Navegación para estudiantes (completa)
  const studentNavLinks = [
    { to: '/app/feed', icon: Home, label: 'Inicio' },
    { to: '/app/my-items', icon: Package, label: 'Mis objetos' },
    { to: '/app/item/create', icon: Plus, label: 'Publicar' },
    { to: '/app/messages', icon: MessageSquare, label: 'Mensajes' },
    { to: '/app/ranking', icon: Trophy, label: 'Ranking' },
    { to: '/app/challenges', icon: Target, label: 'Retos' },
  ]

  // Navegación para admin/moderador (simplificada)
  const adminNavLinks = [
    { to: '/app/feed', icon: Home, label: 'Inicio' },
    { to: '/app/ranking', icon: Trophy, label: 'Ranking' },
    { to: '/app/admin', icon: Shield, label: 'Admin' },
  ]

  const navLinks = isAdmin ? adminNavLinks : studentNavLinks

  return (
    <nav className="sticky top-0 z-40 w-full border-b border-border bg-white/95 backdrop-blur">
      <div className="max-w-7xl mx-auto px-4">
        <div className="h-16 flex items-center justify-between">
          <div className="flex items-center gap-8">
            <Link to="/app/feed" className="flex items-center gap-2">
              <Leaf className="w-6 h-6 text-primary" />
              <span className="text-xl font-bold text-text-primary">Reuse</span>
            </Link>

            <div className="hidden md:flex items-center gap-1">
              {navLinks.map((link) => {
                const Icon = link.icon
                const isActive = location.pathname === link.to
                return (
                  <Link
                    key={link.to}
                    to={link.to}
                    className={cn(
                      'flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-colors',
                      isActive
                        ? 'bg-primary/10 text-primary'
                        : 'text-text-secondary hover:bg-slate-100 hover:text-text-primary'
                    )}
                  >
                    <Icon className="w-4 h-4" />
                    {link.label}
                  </Link>
                )
              })}
            </div>
          </div>

          <div className="flex items-center gap-4">
            {!isAdmin && (
              <Badge variant="eco" className="hidden sm:flex">
                {user?.sustainability_points || 0} pts
              </Badge>
            )}

            <Link
              to="/app/notifications"
              className={cn(
                'p-2 rounded-lg hover:bg-slate-100 transition-colors relative',
                location.pathname === '/app/notifications' && 'bg-primary/10'
              )}
            >
              <Bell className="w-5 h-5" />
              {unreadCount && unreadCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-state-error text-white text-xs font-bold rounded-full min-w-[18px] h-[18px] flex items-center justify-center px-1">
                  {unreadCount > 99 ? '99+' : unreadCount}
                </span>
              )}
            </Link>

            <div className="relative">
              <button
                onClick={() => setShowDropdown(!showDropdown)}
                className="flex items-center gap-2 hover:opacity-80 transition-opacity"
              >
                <Avatar src={user?.avatar_url} alt={user?.full_name || ''} />
              </button>

              {showDropdown && (
                <>
                  <div
                    className="fixed inset-0 z-10"
                    onClick={() => setShowDropdown(false)}
                  />
                  <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border-border py-1 z-20">
                    <Link
                      to="/app/profile"
                      className="flex items-center gap-2 px-4 py-2 text-sm hover:bg-slate-50"
                      onClick={() => setShowDropdown(false)}
                    >
                      <User className="w-4 h-4" />
                      Mi perfil
                    </Link>
                    <Link
                      to="/app/settings"
                      className="flex items-center gap-2 px-4 py-2 text-sm hover:bg-slate-50"
                      onClick={() => setShowDropdown(false)}
                    >
                      <Settings className="w-4 h-4" />
                      Configuración
                    </Link>
                    {isAdmin && (
                      <>
                        <hr className="my-1 border-border" />
                        <Link
                          to="/app/admin"
                          className="flex items-center gap-2 px-4 py-2 text-sm hover:bg-slate-50 text-primary font-medium"
                          onClick={() => setShowDropdown(false)}
                        >
                          <Shield className="w-4 h-4" />
                          Panel de Admin
                        </Link>
                      </>
                    )}
                    <hr className="my-1 border-border" />
                    <button
                      onClick={logout}
                      className="w-full flex items-center gap-2 px-4 py-2 text-sm hover:bg-slate-50 text-state-error"
                    >
                      <LogOut className="w-4 h-4" />
                      Cerrar sesión
                    </button>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>

        {/* Mobile nav */}
        <div className="md:hidden border-t border-border">
          <div className="flex justify-around py-2">
            {navLinks.slice(0, 5).map((link) => {
              const Icon = link.icon
              const isActive = location.pathname === link.to
              return (
                <Link
                  key={link.to}
                  to={link.to}
                  className={cn(
                    'flex flex-col items-center gap-1 px-3 py-2 rounded-lg text-xs font-medium transition-colors',
                    isActive ? 'text-primary' : 'text-text-secondary'
                  )}
                >
                  <Icon className="w-5 h-5" />
                  <span>{link.label}</span>
                </Link>
              )
            })}
          </div>
        </div>
      </div>
    </nav>
  )
}
