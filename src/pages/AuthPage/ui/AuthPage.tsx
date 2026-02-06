import { Card } from '@/shared/ui/Card'
import { Tabs } from '@/shared/ui/Tabs'
import { LoginForm } from '@/features/auth/login/ui/LoginForm'
import { RegisterForm } from '@/features/auth/register/ui/RegisterForm'
import { Leaf } from 'lucide-react'

export default function AuthPage() {
  const tabs = [
    {
      id: 'login',
      label: 'Iniciar sesión',
      content: <LoginForm />,
    },
    {
      id: 'register',
      label: 'Registrarse',
      content: <RegisterForm />,
    },
  ]

  return (
    <div className="min-h-screen flex items-center justify-center py-12 px-4 bg-gradient-to-br from-primary/10 via-eco-soft/30 to-surface">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 mb-4">
            <Leaf className="w-8 h-8 text-primary" />
            <span className="text-2xl font-bold text-text-primary">Reuse</span>
          </div>
          <h1 className="text-2xl font-bold text-text-primary mb-2">Bienvenido</h1>
          <p className="text-text-secondary">Inicia sesión o crea una cuenta para empezar</p>
        </div>

        <Card>
          <Tabs tabs={tabs} defaultTab="login" />
        </Card>

        <p className="text-center text-sm text-text-secondary mt-6">
          Al registrarte, aceptas nuestros{' '}
          <a href="#" className="text-primary hover:underline">
            Términos de uso
          </a>{' '}
          y{' '}
          <a href="#" className="text-primary hover:underline">
            Política de privacidad
          </a>
        </p>
      </div>
    </div>
  )
}
