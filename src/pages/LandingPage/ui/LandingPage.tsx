import { Button } from '@/shared/ui/Button'
import { Card } from '@/shared/ui/Card'
import { useNavigate } from 'react-router-dom'
import { ChevronDown } from 'lucide-react'
import { useState } from 'react'

export default function LandingPage() {
  const navigate = useNavigate()

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative pt-28 pb-16 md:pt-36 md:pb-24 overflow-hidden bg-gradient-to-br from-primary/10 via-eco-soft/30 to-surface">
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center space-y-8">
            {/* Badges */}
            <div className="flex flex-wrap gap-2 justify-center">
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-eco-soft text-eco-leaf text-sm font-semibold">
                <span className="text-lg">🌱</span> Economía circular
              </span>
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50 text-blue-700 text-sm font-semibold">
                <span className="text-lg">🎓</span> Comunidad PUCE
              </span>
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-amber-50 text-amber-700 text-sm font-semibold">
                <span className="text-lg">⚡</span> Intercambio rápido
              </span>
            </div>

            {/* Main Heading */}
            <div className="space-y-4">
              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold leading-tight">
                Dale una{' '}
                <span className="bg-gradient-to-r from-primary via-primary-light to-eco-lime bg-clip-text text-transparent">
                  segunda vida
                </span>{' '}
                a tus cosas
              </h1>
              <p className="text-xl sm:text-2xl text-text-primary font-semibold">
                Intercambio fácil y sostenible entre estudiantes de la PUCE
              </p>
            </div>

            {/* Description */}
            <p className="text-lg text-text-secondary leading-relaxed max-w-3xl mx-auto">
              Reuse es una sistema digital que permite a los estudiantes intercambiar libros, materiales académicos,
              ropa universitaria y accesorios electrónicos, promoviendo la reutilización y la economía circular dentro
              del campus.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" onClick={() => navigate('/auth')}>
                Registrarse ahora
              </Button>
              <Button variant="secondary" size="lg" onClick={() => navigate('/auth')}>
                Iniciar Sesión
              </Button>
            </div>

            {/* Stats Mini */}
            <div className="grid grid-cols-3 gap-4 pt-8 max-w-2xl mx-auto">
              <div className="text-center">
                <div className="text-3xl font-bold text-primary">350+</div>
                <div className="text-sm text-text-secondary">Objetos reutilizados</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-primary">120+</div>
                <div className="text-sm text-text-secondary">Intercambios</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-primary">1.8K+</div>
                <div className="text-sm text-text-secondary">Puntos generados</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Cómo funciona */}
      <section id="como-funciona" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-4xl sm:text-5xl font-extrabold text-text-primary">
              Intercambia en solo{' '}
              <span className="bg-gradient-to-r from-primary to-eco-lime bg-clip-text text-transparent">3 pasos</span>
            </h2>
            <p className="text-xl text-text-secondary max-w-2xl mx-auto">
              Un proceso simple y seguro para intercambiar objetos dentro del campus
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Step 1 */}
            <Card className="relative group hover:shadow-xl transition-all duration-300 hover:-translate-y-2">
              <div className="flex items-start justify-between mb-6">
                <div className="w-16 h-16 bg-gradient-to-br from-primary to-primary-dark rounded-2xl flex items-center justify-center text-white text-2xl font-bold shadow-lg">
                  1
                </div>
                <div className="text-6xl opacity-20 group-hover:opacity-30 transition-opacity">📸</div>
              </div>

              <div className="space-y-3">
                <h3 className="text-2xl font-bold text-text-primary">Publica tu objeto</h3>
                <p className="text-text-secondary leading-relaxed">
                  Sube fotos, describe el estado del artículo y define qué deseas intercambiar.
                </p>
              </div>

              <div className="flex gap-2 pt-6 mt-6 border-t border-border">
                <div className="w-14 h-14 rounded-lg bg-gradient-to-br from-primary to-eco-leaf"></div>
                <div className="w-14 h-14 rounded-lg bg-gradient-to-br from-primary to-eco-leaf opacity-60"></div>
                <div className="w-14 h-14 rounded-lg bg-gradient-to-br from-primary to-eco-leaf opacity-30"></div>
              </div>
            </Card>

            {/* Step 2 */}
            <Card className="relative group hover:shadow-xl transition-all duration-300 hover:-translate-y-2">
              <div className="flex items-start justify-between mb-6">
                <div className="w-16 h-16 bg-gradient-to-br from-primary to-primary-dark rounded-2xl flex items-center justify-center text-white text-2xl font-bold shadow-lg">
                  2
                </div>
                <div className="text-6xl opacity-20 group-hover:opacity-30 transition-opacity">💬</div>
              </div>

              <div className="space-y-3">
                <h3 className="text-2xl font-bold text-text-primary">Chatea y coordina</h3>
                <p className="text-text-secondary leading-relaxed">
                  Conversa mediante el chat interno y acuerda un punto de encuentro dentro del campus.
                </p>
              </div>

              <div className="space-y-2 pt-6 mt-6 border-t border-border">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-primary"></div>
                  <div className="flex-1 h-3 bg-gray-200 rounded"></div>
                </div>
                <div className="flex items-center gap-2 justify-end">
                  <div className="flex-1 h-3 bg-eco-soft rounded"></div>
                  <div className="w-8 h-8 rounded-full bg-eco-leaf"></div>
                </div>
              </div>
            </Card>

            {/* Step 3 */}
            <Card className="relative group hover:shadow-xl transition-all duration-300 hover:-translate-y-2">
              <div className="flex items-start justify-between mb-6">
                <div className="w-16 h-16 bg-gradient-to-br from-primary to-primary-dark rounded-2xl flex items-center justify-center text-white text-2xl font-bold shadow-lg">
                  3
                </div>
                <div className="text-6xl opacity-20 group-hover:opacity-30 transition-opacity">✅</div>
              </div>

              <div className="space-y-3">
                <h3 className="text-2xl font-bold text-text-primary">Confirma el intercambio</h3>
                <p className="text-text-secondary leading-relaxed">
                  Ambas partes confirman el intercambio y obtienen puntos de sostenibilidad.
                </p>
              </div>

              <div className="pt-6 mt-6 border-t border-border">
                <div className="flex items-center gap-3">
                  <div className="flex-1 text-center py-4 rounded-xl bg-eco-soft">
                    <div className="text-2xl font-bold text-eco-leaf">+15</div>
                    <div className="text-xs text-eco-leaf font-semibold">Puntos</div>
                  </div>
                  <div className="text-3xl">🏆</div>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* Beneficios */}
      <section id="beneficios" className="py-20 bg-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-4xl sm:text-5xl font-extrabold text-text-primary">
              ¿Por qué usar{' '}
              <span className="bg-gradient-to-r from-primary to-eco-lime bg-clip-text text-transparent">Reuse</span>?
            </h2>
            <p className="text-xl text-text-secondary max-w-2xl mx-auto">
              Beneficios que hacen la diferencia para ti y el planeta
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <Card className="hover:shadow-xl transition-all duration-300 hover:-translate-y-2 space-y-4">
              <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-primary/10 to-eco-lime/10 flex items-center justify-center text-3xl">
                🔒
              </div>
              <h3 className="text-xl font-bold text-text-primary">Intercambio seguro</h3>
              <p className="text-text-secondary">
                Todos los intercambios se realizan dentro del campus universitario entre estudiantes verificados.
              </p>
            </Card>

            <Card className="hover:shadow-xl transition-all duration-300 hover:-translate-y-2 space-y-4">
              <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-primary/10 to-eco-lime/10 flex items-center justify-center text-3xl">
                💰
              </div>
              <h3 className="text-xl font-bold text-text-primary">Ahorro económico</h3>
              <p className="text-text-secondary">
                Obtén lo que necesitas sin gastar dinero, perfecto para el presupuesto estudiantil.
              </p>
            </Card>

            <Card className="hover:shadow-xl transition-all duration-300 hover:-translate-y-2 space-y-4">
              <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-primary/10 to-eco-lime/10 flex items-center justify-center text-3xl">
                🎮
              </div>
              <h3 className="text-xl font-bold text-text-primary">Gamificación</h3>
              <p className="text-text-secondary">
                Gana puntos e insignias ecológicas por cada intercambio exitoso.
              </p>
            </Card>

            <Card className="hover:shadow-xl transition-all duration-300 hover:-translate-y-2 space-y-4">
              <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-primary/10 to-eco-lime/10 flex items-center justify-center text-3xl">
                🌍
              </div>
              <h3 className="text-xl font-bold text-text-primary">Educación ambiental</h3>
              <p className="text-text-secondary">
                Aprende sobre sostenibilidad y economía circular mientras intercambias.
              </p>
            </Card>

            <Card className="hover:shadow-xl transition-all duration-300 hover:-translate-y-2 space-y-4">
              <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-primary/10 to-eco-lime/10 flex items-center justify-center text-3xl">
                ♻️
              </div>
              <h3 className="text-xl font-bold text-text-primary">Reducción de residuos</h3>
              <p className="text-text-secondary">
                Reduce residuos y promueve el consumo responsable en tu universidad.
              </p>
            </Card>

            <Card className="hover:shadow-xl transition-all duration-300 hover:-translate-y-2 space-y-4">
              <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-primary/10 to-eco-lime/10 flex items-center justify-center text-3xl">
                🤝
              </div>
              <h3 className="text-xl font-bold text-text-primary">Impacto positivo</h3>
              <p className="text-text-secondary">
                Contribuye activamente a un campus más sostenible y consciente.
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* Categorías */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-4xl sm:text-5xl font-extrabold text-text-primary">
              ¿Qué puedes{' '}
              <span className="bg-gradient-to-r from-primary to-eco-lime bg-clip-text text-transparent">
                reutilizar
              </span>
              ?
            </h2>
            <p className="text-xl text-text-secondary">Amplia variedad de categorías para intercambiar</p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            <Card className="text-center space-y-3 hover:scale-105 hover:rotate-2 transition-all duration-300 cursor-pointer">
              <div className="text-5xl">📚</div>
              <h3 className="font-bold text-text-primary">Libros y apuntes</h3>
            </Card>

            <Card className="text-center space-y-3 hover:scale-105 hover:rotate-2 transition-all duration-300 cursor-pointer">
              <div className="text-5xl">🗂️</div>
              <h3 className="font-bold text-text-primary">Material académico</h3>
            </Card>

            <Card className="text-center space-y-3 hover:scale-105 hover:rotate-2 transition-all duration-300 cursor-pointer">
              <div className="text-5xl">👕</div>
              <h3 className="font-bold text-text-primary">Ropa universitaria</h3>
            </Card>

            <Card className="text-center space-y-3 hover:scale-105 hover:rotate-2 transition-all duration-300 cursor-pointer">
              <div className="text-5xl">🔌</div>
              <h3 className="font-bold text-text-primary">Accesorios electrónicos</h3>
            </Card>

            <Card className="text-center space-y-3 hover:scale-105 hover:rotate-2 transition-all duration-300 cursor-pointer">
              <div className="text-5xl">🧪</div>
              <h3 className="font-bold text-text-primary">Equipos de laboratorio</h3>
            </Card>
          </div>
        </div>
      </section>

      {/* Impacto */}
      <section
        id="impacto"
        className="py-20 bg-gradient-to-br from-primary via-primary-dark to-primary-dark text-white relative overflow-hidden"
      >
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-4xl sm:text-5xl font-extrabold">Impacto positivo generado</h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-12">
            <div className="text-center space-y-3 bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20">
              <div className="text-6xl sm:text-7xl font-extrabold">120+</div>
              <div className="text-xl font-bold text-eco-lime">Intercambios realizados</div>
              <p className="text-white/70">Estudiantes ayudándose mutuamente</p>
            </div>

            <div className="text-center space-y-3 bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20">
              <div className="text-6xl sm:text-7xl font-extrabold">350+</div>
              <div className="text-xl font-bold text-eco-lime">Objetos reutilizados</div>
              <p className="text-white/70">Menos desperdicio en el campus</p>
            </div>

            <div className="text-center space-y-3 bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20">
              <div className="text-6xl sm:text-7xl font-extrabold">1.8K+</div>
              <div className="text-xl font-bold text-eco-lime">Puntos de sostenibilidad</div>
              <p className="text-white/70">Impacto ambiental medible</p>
            </div>
          </div>

          <p className="text-center text-white/60 text-sm">
            * Valores DEMO. En producción se calcularán desde la base de datos en tiempo real.
          </p>
        </div>
      </section>

      {/* Retos y Gamificación */}
      <section className="py-20 bg-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Retos */}
            <div className="space-y-8">
              <div className="space-y-4">
                <h2 className="text-4xl font-extrabold text-text-primary">
                  Aprende y participa por un campus{' '}
                  <span className="bg-gradient-to-r from-primary to-eco-lime bg-clip-text text-transparent">
                    más sostenible
                  </span>
                </h2>
                <p className="text-xl text-text-secondary">Completa retos semanales y gana insignias especiales</p>
              </div>

              <div className="space-y-4">
                <Card className="flex gap-4 hover:shadow-lg transition-shadow">
                  <div className="w-14 h-14 rounded-xl bg-eco-soft flex items-center justify-center text-3xl flex-shrink-0">
                    📖
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="font-bold text-text-primary">Semana 1</h3>
                      <span className="px-3 py-1 rounded-full bg-eco-soft text-eco-leaf text-xs font-bold">Activo</span>
                    </div>
                    <p className="text-text-secondary">Reutiliza un libro académico</p>
                  </div>
                </Card>

                <Card className="flex gap-4 hover:shadow-lg transition-shadow">
                  <div className="w-14 h-14 rounded-xl bg-blue-50 flex items-center justify-center text-3xl flex-shrink-0">
                    👔
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="font-bold text-text-primary">Semana 2</h3>
                      <span className="px-3 py-1 rounded-full bg-gray-100 text-gray-600 text-xs font-bold">
                        Próximamente
                      </span>
                    </div>
                    <p className="text-text-secondary">Intercambia ropa universitaria</p>
                  </div>
                </Card>

                <Card className="flex gap-4 hover:shadow-lg transition-shadow">
                  <div className="w-14 h-14 rounded-xl bg-amber-50 flex items-center justify-center text-3xl flex-shrink-0">
                    💻
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="font-bold text-text-primary">Semana 3</h3>
                      <span className="px-3 py-1 rounded-full bg-gray-100 text-gray-600 text-xs font-bold">
                        Próximamente
                      </span>
                    </div>
                    <p className="text-text-secondary">Intercambia accesorios electrónicos</p>
                  </div>
                </Card>
              </div>
            </div>

            {/* Insignias */}
            <div className="space-y-6">
              <h3 className="text-2xl font-bold text-text-primary">Insignias disponibles</h3>

              <div className="grid grid-cols-2 gap-4">
                <Card className="text-center space-y-3 hover:shadow-xl transition-all duration-300 hover:-translate-y-2">
                  <div className="text-6xl">🌱</div>
                  <h4 className="font-bold text-text-primary">Primer Intercambio</h4>
                  <p className="text-sm text-text-secondary">Completa tu primer intercambio</p>
                </Card>

                <Card className="text-center space-y-3 hover:shadow-xl transition-all duration-300 hover:-translate-y-2">
                  <div className="text-6xl">♻️</div>
                  <h4 className="font-bold text-text-primary">Reutilizador frecuente</h4>
                  <p className="text-sm text-text-secondary">Realiza 10 intercambios</p>
                </Card>

                <Card className="text-center space-y-3 hover:shadow-xl transition-all duration-300 hover:-translate-y-2">
                  <div className="text-6xl">🏆</div>
                  <h4 className="font-bold text-text-primary">Top facultad</h4>
                  <p className="text-sm text-text-secondary">Lidera el ranking</p>
                </Card>

                <Card className="text-center space-y-3 hover:shadow-xl transition-all duration-300 hover:-translate-y-2">
                  <div className="text-6xl">🌍</div>
                  <h4 className="font-bold text-text-primary">Estudiante consciente</h4>
                  <p className="text-sm text-text-secondary">Completa todos los retos</p>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <FAQSection />

      {/* CTA Final */}
      <section className="py-20 bg-gradient-to-br from-eco-soft via-eco-lime to-primary relative overflow-hidden">
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-8">
          <h2 className="text-4xl sm:text-6xl font-extrabold text-white">Empieza a reutilizar hoy</h2>
          <p className="text-xl sm:text-2xl text-white/90 leading-relaxed max-w-2xl mx-auto">
            Únete a Reuse y forma parte de una comunidad estudiantil que apuesta por la sostenibilidad.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
            <Button
              size="lg"
              variant="secondary"
              className="bg-white text-primary hover:bg-gray-50"
              onClick={() => navigate('/auth')}
            >
              Iniciar Sesión
            </Button>
            <Button
              size="lg"
              className="bg-primary-dark text-white hover:bg-primary-dark/90"
              onClick={() => navigate('/auth')}
            >
              Registrarse ahora
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}

function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  const faqs = [
    {
      question: '¿Reuse permite compras con dinero?',
      answer:
        'No. Reuse está enfocada únicamente en el intercambio y la reutilización. No se permite ningún tipo de transacción monetaria.',
    },
    {
      question: '¿Dónde se realizan los intercambios?',
      answer:
        'Dentro del campus PUCE, coordinados mediante el chat interno. Puedes acordar el lugar exacto con la otra persona (biblioteca, cafetería, facultad, etc.).',
    },
    {
      question: '¿Cómo se ganan los puntos?',
      answer:
        'Cuando ambas partes confirman un intercambio exitoso. Los puntos varían según el tipo de objeto intercambiado y si completas retos semanales.',
    },
  ]

  return (
    <section id="faq" className="py-20 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-4xl sm:text-5xl font-extrabold text-text-primary">Preguntas frecuentes</h2>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="bg-surface rounded-2xl border-2 border-border overflow-hidden transition-all duration-300"
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full px-6 py-5 flex items-center justify-between text-left hover:bg-gray-50 transition-colors"
              >
                <span className="font-bold text-text-primary pr-8">{faq.question}</span>
                <ChevronDown
                  className={`w-6 h-6 text-primary flex-shrink-0 transition-transform duration-300 ${
                    openIndex === index ? 'rotate-180' : ''
                  }`}
                />
              </button>
              <div
                className={`px-6 overflow-hidden transition-all duration-300 ${
                  openIndex === index ? 'max-h-96 pb-5' : 'max-h-0'
                }`}
              >
                <p className="text-text-secondary leading-relaxed">{faq.answer}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
