import { Link, useLocation } from 'react-router-dom'
import { Button } from '@/shared/ui/Button'
import { Leaf } from 'lucide-react'

export function Navbar() {
  const location = useLocation()
  const isLandingPage = location.pathname === '/'

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-xl border-b border-gray-100 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-primary to-primary-dark rounded-xl flex items-center justify-center shadow-lg">
              <Leaf className="w-6 h-6 text-white" strokeWidth={2.5} />
            </div>
            <span className="text-xl font-bold text-text-primary">Reuse</span>
          </Link>

          {/* Nav Links - Solo visible en desktop y en la landing page */}
          {isLandingPage && (
            <div className="hidden md:flex items-center gap-8">
              <button
                onClick={() => scrollToSection('como-funciona')}
                className="text-text-secondary hover:text-primary font-medium transition-colors"
              >
                Cómo funciona
              </button>
              <button
                onClick={() => scrollToSection('beneficios')}
                className="text-text-secondary hover:text-primary font-medium transition-colors"
              >
                Beneficios
              </button>
              <button
                onClick={() => scrollToSection('impacto')}
                className="text-text-secondary hover:text-primary font-medium transition-colors"
              >
                Impacto
              </button>
              <button
                onClick={() => scrollToSection('faq')}
                className="text-text-secondary hover:text-primary font-medium transition-colors"
              >
                FAQ
              </button>
            </div>
          )}

          {/* CTA Buttons */}
          <div className="flex items-center gap-3">
            <Link to="/auth" className="hidden sm:block">
              <Button variant="secondary" size="sm">
                Iniciar Sesión
              </Button>
            </Link>
            <Link to="/auth">
              <Button size="sm" className="bg-gradient-to-r from-primary to-primary-dark">
                Registrarse
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </nav>
  )
}
