import { useState } from 'react'
import {
  LayoutDashboard,
  Users,
  Package,
  FileText,
  Building2,
  Tags,
  MapPin,
  Menu,
  X
} from 'lucide-react'
import { AdminDashboard } from './AdminDashboard'
import { UsersManagement } from './UsersManagement'
import { OffersManagement } from './OffersManagement'
import { ReportsSection } from './ReportsSection'
import { FacultiesManagement } from './FacultiesManagement'
import { CategoriesManagement } from './CategoriesManagement'
import { LocationsManagement } from './LocationsManagement'

type AdminSection =
  | 'dashboard'
  | 'users'
  | 'offers'
  | 'reports'
  | 'faculties'
  | 'categories'
  | 'locations'

interface NavItem {
  id: AdminSection
  label: string
  icon: typeof LayoutDashboard
}

const navItems: NavItem[] = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'users', label: 'Usuarios', icon: Users },
  { id: 'offers', label: 'Publicaciones', icon: Package },
  { id: 'reports', label: 'Reportes', icon: FileText },
  { id: 'faculties', label: 'Facultades', icon: Building2 },
  { id: 'categories', label: 'Categorias', icon: Tags },
  { id: 'locations', label: 'Ubicaciones', icon: MapPin },
]

export default function AdminPage() {
  const [activeSection, setActiveSection] = useState<AdminSection>('dashboard')
  const [isSidebarOpen, setIsSidebarOpen] = useState(false)

  const renderContent = () => {
    switch (activeSection) {
      case 'dashboard':
        return <AdminDashboard />
      case 'users':
        return <UsersManagement />
      case 'offers':
        return <OffersManagement />
      case 'reports':
        return <ReportsSection />
      case 'faculties':
        return <FacultiesManagement />
      case 'categories':
        return <CategoriesManagement />
      case 'locations':
        return <LocationsManagement />
      default:
        return <AdminDashboard />
    }
  }

  return (
    <div className="min-h-screen bg-surface flex">
      {/* Mobile sidebar toggle */}
      <button
        className="lg:hidden fixed top-4 left-4 z-50 p-2 bg-white rounded-lg shadow-md"
        onClick={() => setIsSidebarOpen(!isSidebarOpen)}
      >
        {isSidebarOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      {/* Sidebar */}
      <aside
        className={`
          fixed lg:static inset-y-0 left-0 z-40
          w-64 bg-white border-r border-gray-200
          transform transition-transform duration-200 ease-in-out
          ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
        `}
      >
        <div className="p-6 border-b border-gray-200">
          <h1 className="text-xl font-bold text-primary">Panel Admin</h1>
          <p className="text-sm text-text-secondary">Reuse PUCE</p>
        </div>

        <nav className="p-4 space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon
            const isActive = activeSection === item.id
            return (
              <button
                key={item.id}
                onClick={() => {
                  setActiveSection(item.id)
                  setIsSidebarOpen(false)
                }}
                className={`
                  w-full flex items-center gap-3 px-4 py-3 rounded-lg
                  transition-colors text-left
                  ${isActive
                    ? 'bg-primary/10 text-primary font-medium'
                    : 'text-text-secondary hover:bg-gray-100'
                  }
                `}
              >
                <Icon size={20} />
                <span>{item.label}</span>
              </button>
            )
          })}
        </nav>
      </aside>

      {/* Backdrop for mobile */}
      {isSidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-30 lg:hidden"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      {/* Main content */}
      <main className="flex-1 p-4 lg:p-8 overflow-auto">
        <div className="max-w-7xl mx-auto">
          {renderContent()}
        </div>
      </main>
    </div>
  )
}
