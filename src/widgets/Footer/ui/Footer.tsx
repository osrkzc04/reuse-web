import { Leaf, Heart } from 'lucide-react'

export function Footer() {
  return (
    <footer className="border-t border-border bg-white">
      <div className="max-w-6xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Leaf className="w-6 h-6 text-primary" />
              <span className="text-xl font-bold text-text-primary">Reuse</span>
            </div>
            <p className="text-sm text-text-secondary">
              Sistema de intercambio sostenible para la comunidad PUCE
            </p>
          </div>

          <div>
            <h3 className="font-semibold text-text-primary mb-4">Sistema</h3>
            <ul className="space-y-2 text-sm text-text-secondary">
              <li>
                <a href="#como-funciona" className="hover:text-primary transition-colors">
                  Cómo funciona
                </a>
              </li>
              <li>
                <a href="#beneficios" className="hover:text-primary transition-colors">
                  Beneficios
                </a>
              </li>
              <li>
                <a href="#impacto" className="hover:text-primary transition-colors">
                  Impacto
                </a>
              </li>
              <li>
                <a href="#faq" className="hover:text-primary transition-colors">
                  FAQ
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-text-primary mb-4">Comunidad</h3>
            <ul className="space-y-2 text-sm text-text-secondary">
              <li>
                <a href="#" className="hover:text-primary transition-colors">
                  Blog
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary transition-colors">
                  Historias de éxito
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary transition-colors">
                  FAQ
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-text-primary mb-4">Legal</h3>
            <ul className="space-y-2 text-sm text-text-secondary">
              <li>
                <a href="#" className="hover:text-primary transition-colors">
                  Términos de uso
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary transition-colors">
                  Privacidad
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary transition-colors">
                  Contacto
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-border">
          <p className="text-sm text-text-secondary text-center flex items-center justify-center gap-1">
            Hecho con <Heart className="w-4 h-4 text-state-error fill-current" /> por estudiantes PUCE
          </p>
          <p className="text-xs text-text-secondary text-center mt-2">
            © 2026 Reuse. Todos los derechos reservados.
          </p>
        </div>
      </div>
    </footer>
  )
}
