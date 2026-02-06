import { useState } from 'react'
import { FileText, Download, Filter, ChevronLeft, ChevronRight } from 'lucide-react'
import { apiClient } from '@/shared/api/client'
import { ENDPOINTS } from '@/shared/api/endpoints'
import { Spinner } from '@/shared/ui/Spinner'
import { Button } from '@/shared/ui/Button'

type ReportType = 'transactions' | 'audit' | 'triggers'

interface ReportTab {
  id: ReportType
  label: string
  endpoint: string
  exportEndpoint: string
}

const reportTabs: ReportTab[] = [
  {
    id: 'transactions',
    label: 'Transacciones',
    endpoint: ENDPOINTS.REPORTS_TRANSACTIONS,
    exportEndpoint: ENDPOINTS.REPORTS_TRANSACTIONS_EXPORT,
  },
  {
    id: 'audit',
    label: 'Auditoria',
    endpoint: ENDPOINTS.REPORTS_AUDIT,
    exportEndpoint: ENDPOINTS.REPORTS_AUDIT_EXPORT,
  },
  {
    id: 'triggers',
    label: 'Log de Triggers',
    endpoint: ENDPOINTS.REPORTS_TRIGGERS,
    exportEndpoint: ENDPOINTS.REPORTS_TRIGGERS_EXPORT,
  },
]

export function ReportsSection() {
  const [activeTab, setActiveTab] = useState<ReportType>('transactions')
  const [data, setData] = useState<any[]>([])
  const [total, setTotal] = useState(0)
  const [page, setPage] = useState(1)
  const [perPage] = useState(20)
  const [isLoading, setIsLoading] = useState(false)
  const [isExporting, setIsExporting] = useState(false)
  const [dateFrom, setDateFrom] = useState('')
  const [dateTo, setDateTo] = useState('')

  const currentTab = reportTabs.find(t => t.id === activeTab)!

  const fetchReport = async () => {
    try {
      setIsLoading(true)
      const params = new URLSearchParams({
        page: page.toString(),
        per_page: perPage.toString(),
      })
      if (dateFrom) params.append('date_from', new Date(dateFrom).toISOString())
      if (dateTo) params.append('date_to', new Date(dateTo).toISOString())

      const { data: response } = await apiClient.get(`${currentTab.endpoint}?${params}`)
      setData(response.data)
      setTotal(response.total)
    } catch (err) {
      console.error('Error fetching report:', err)
    } finally {
      setIsLoading(false)
    }
  }

  const handleExport = async () => {
    try {
      setIsExporting(true)
      const params = new URLSearchParams()
      if (dateFrom) params.append('date_from', new Date(dateFrom).toISOString())
      if (dateTo) params.append('date_to', new Date(dateTo).toISOString())

      const response = await apiClient.get(`${currentTab.exportEndpoint}?${params}`, {
        responseType: 'blob'
      })

      const url = window.URL.createObjectURL(new Blob([response.data]))
      const link = document.createElement('a')
      link.href = url
      link.setAttribute('download', `reporte_${activeTab}_${new Date().toISOString().split('T')[0]}.csv`)
      document.body.appendChild(link)
      link.click()
      link.remove()
    } catch (err) {
      console.error('Error exporting report:', err)
      alert('Error al exportar el reporte')
    } finally {
      setIsExporting(false)
    }
  }

  const handleTabChange = (tabId: ReportType) => {
    setActiveTab(tabId)
    setData([])
    setTotal(0)
    setPage(1)
  }

  const totalPages = Math.ceil(total / perPage)

  const renderTransactionsTable = () => (
    <table className="w-full">
      <thead className="bg-gray-50 border-b border-gray-200">
        <tr>
          <th className="px-4 py-3 text-left text-sm font-medium text-text-secondary">Titulo</th>
          <th className="px-4 py-3 text-left text-sm font-medium text-text-secondary">Propietario</th>
          <th className="px-4 py-3 text-left text-sm font-medium text-text-secondary">Categoria</th>
          <th className="px-4 py-3 text-left text-sm font-medium text-text-secondary">Estado</th>
          <th className="px-4 py-3 text-left text-sm font-medium text-text-secondary">Creditos</th>
          <th className="px-4 py-3 text-left text-sm font-medium text-text-secondary">Fecha</th>
        </tr>
      </thead>
      <tbody className="divide-y divide-gray-100">
        {data.map((item: any) => (
          <tr key={item.id} className="hover:bg-gray-50">
            <td className="px-4 py-3 text-sm">{item.title}</td>
            <td className="px-4 py-3 text-sm">{item.owner_name}</td>
            <td className="px-4 py-3 text-sm">{item.category_name}</td>
            <td className="px-4 py-3 text-sm">{item.status}</td>
            <td className="px-4 py-3 text-sm">{item.credits_value}</td>
            <td className="px-4 py-3 text-sm">{new Date(item.created_at).toLocaleDateString()}</td>
          </tr>
        ))}
      </tbody>
    </table>
  )

  const renderAuditTable = () => (
    <table className="w-full">
      <thead className="bg-gray-50 border-b border-gray-200">
        <tr>
          <th className="px-4 py-3 text-left text-sm font-medium text-text-secondary">Accion</th>
          <th className="px-4 py-3 text-left text-sm font-medium text-text-secondary">Entidad</th>
          <th className="px-4 py-3 text-left text-sm font-medium text-text-secondary">Usuario</th>
          <th className="px-4 py-3 text-left text-sm font-medium text-text-secondary">IP</th>
          <th className="px-4 py-3 text-left text-sm font-medium text-text-secondary">Fecha</th>
        </tr>
      </thead>
      <tbody className="divide-y divide-gray-100">
        {data.map((item: any) => (
          <tr key={item.id} className="hover:bg-gray-50">
            <td className="px-4 py-3 text-sm font-medium">{item.action_type}</td>
            <td className="px-4 py-3 text-sm">{item.entity_type}</td>
            <td className="px-4 py-3 text-sm">{item.user_name || '-'}</td>
            <td className="px-4 py-3 text-sm text-text-secondary">{item.ip_address || '-'}</td>
            <td className="px-4 py-3 text-sm">{new Date(item.created_at).toLocaleString()}</td>
          </tr>
        ))}
      </tbody>
    </table>
  )

  const renderTriggersTable = () => (
    <table className="w-full">
      <thead className="bg-gray-50 border-b border-gray-200">
        <tr>
          <th className="px-4 py-3 text-left text-sm font-medium text-text-secondary">Tabla</th>
          <th className="px-4 py-3 text-left text-sm font-medium text-text-secondary">Operacion</th>
          <th className="px-4 py-3 text-left text-sm font-medium text-text-secondary">ID Registro</th>
          <th className="px-4 py-3 text-left text-sm font-medium text-text-secondary">Usuario</th>
          <th className="px-4 py-3 text-left text-sm font-medium text-text-secondary">Fecha</th>
        </tr>
      </thead>
      <tbody className="divide-y divide-gray-100">
        {data.map((item: any) => (
          <tr key={item.id} className="hover:bg-gray-50">
            <td className="px-4 py-3 text-sm font-medium">{item.table_name}</td>
            <td className="px-4 py-3">
              <span className={`px-2 py-1 text-xs rounded-full ${
                item.operation === 'INSERT' ? 'bg-eco-soft text-eco-leaf' :
                item.operation === 'UPDATE' ? 'bg-blue-100 text-blue-700' :
                'bg-red-100 text-red-700'
              }`}>
                {item.operation}
              </span>
            </td>
            <td className="px-4 py-3 text-sm text-text-secondary">{item.record_id}</td>
            <td className="px-4 py-3 text-sm">{item.changed_by_name || '-'}</td>
            <td className="px-4 py-3 text-sm">{new Date(item.created_at).toLocaleString()}</td>
          </tr>
        ))}
      </tbody>
    </table>
  )

  const renderTable = () => {
    switch (activeTab) {
      case 'transactions':
        return renderTransactionsTable()
      case 'audit':
        return renderAuditTable()
      case 'triggers':
        return renderTriggersTable()
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-text-primary">Reportes</h1>
        <p className="text-text-secondary">Genera y exporta reportes del sistema</p>
      </div>

      {/* Tabs */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100">
        <div className="border-b border-gray-200">
          <nav className="flex">
            {reportTabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => handleTabChange(tab.id)}
                className={`px-6 py-4 text-sm font-medium border-b-2 transition-colors ${
                  activeTab === tab.id
                    ? 'border-primary text-primary'
                    : 'border-transparent text-text-secondary hover:text-text-primary'
                }`}
              >
                <FileText size={16} className="inline mr-2" />
                {tab.label}
              </button>
            ))}
          </nav>
        </div>

        {/* Filters */}
        <div className="p-4 border-b border-gray-200">
          <div className="flex flex-col md:flex-row gap-4 items-end">
            <div>
              <label className="block text-sm text-text-secondary mb-1">Desde</label>
              <input
                type="date"
                value={dateFrom}
                onChange={(e) => setDateFrom(e.target.value)}
                className="px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50"
              />
            </div>
            <div>
              <label className="block text-sm text-text-secondary mb-1">Hasta</label>
              <input
                type="date"
                value={dateTo}
                onChange={(e) => setDateTo(e.target.value)}
                className="px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50"
              />
            </div>
            <Button onClick={fetchReport} disabled={isLoading}>
              <Filter size={16} className="mr-2" />
              {isLoading ? 'Cargando...' : 'Generar Reporte'}
            </Button>
            <Button variant="secondary" onClick={handleExport} disabled={isExporting || data.length === 0}>
              <Download size={16} className="mr-2" />
              {isExporting ? 'Exportando...' : 'Exportar CSV'}
            </Button>
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          {isLoading ? (
            <div className="flex justify-center py-10">
              <Spinner size="lg" />
            </div>
          ) : data.length === 0 ? (
            <div className="text-center py-10 text-text-secondary">
              <FileText size={48} className="mx-auto mb-4 opacity-50" />
              <p>Haz clic en "Generar Reporte" para ver los datos</p>
            </div>
          ) : (
            renderTable()
          )}
        </div>

        {/* Pagination */}
        {data.length > 0 && (
          <div className="px-4 py-3 border-t border-gray-200 flex items-center justify-between">
            <p className="text-sm text-text-secondary">
              Mostrando {data.length} de {total} registros
            </p>
            <div className="flex items-center gap-2">
              <button
                onClick={() => { setPage(p => Math.max(1, p - 1)); fetchReport() }}
                disabled={page === 1}
                className="p-2 rounded-lg hover:bg-gray-100 disabled:opacity-50"
              >
                <ChevronLeft size={20} />
              </button>
              <span className="text-sm">
                Pagina {page} de {totalPages || 1}
              </span>
              <button
                onClick={() => { setPage(p => Math.min(totalPages, p + 1)); fetchReport() }}
                disabled={page === totalPages}
                className="p-2 rounded-lg hover:bg-gray-100 disabled:opacity-50"
              >
                <ChevronRight size={20} />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
