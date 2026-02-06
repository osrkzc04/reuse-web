import { Card } from '@/shared/ui/Card'
import { Settings } from 'lucide-react'

export default function SettingsPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-text-primary mb-8">Configuración</h1>

      <Card>
        <Settings className="w-12 h-12 text-text-secondary mx-auto mb-4" />
        <p className="text-text-secondary text-center">Configuración en desarrollo</p>
      </Card>
    </div>
  )
}
