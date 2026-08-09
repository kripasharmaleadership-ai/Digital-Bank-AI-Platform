import { AlertBanner } from '../../components/AlertBanner'
import { DataTable } from '../../components/DataTable'
import { MetricCard } from '../../components/MetricCard'
import { ModelStatusBadge } from '../../components/ModelStatusBadge'

type ModelRow = {
  name: string
  stage: 'development' | 'staging' | 'production' | 'placeholder'
  version: string
}

const metrics = [
  { label: 'Customers', value: '12,480', hint: 'Active banking relationships' },
  { label: 'Active ML Models', value: '3', hint: 'Placeholder registry entries' },
  { label: 'Predictions Today', value: '1,284', hint: 'Credit and fraud traffic' },
  { label: 'Fraud Alerts', value: '18', hint: 'Threshold-triggered reviews' },
  { label: 'Credit Reviews', value: '42', hint: 'Manual review queue' },
  { label: 'Model Health', value: 'Healthy', hint: 'All services reporting' },
]

const modelRows: ModelRow[] = [
  { name: 'credit-risk-placeholder', stage: 'staging', version: 'v0.1.0' },
  { name: 'fraud-detection-placeholder', stage: 'staging', version: 'v0.1.0' },
]

export function OverviewPage() {
  return (
    <div className="page-stack">
      <AlertBanner
        title="Scaffold status"
        message="The platform is wired with placeholder services and mock data so later chapters can replace the internals without changing the product shell."
      />
      <section className="metrics-grid">
        {metrics.map((metric) => (
          <MetricCard key={metric.label} {...metric} />
        ))}
      </section>
      <section className="panel">
        <div className="panel-head">
          <div>
            <h3>Registered Models</h3>
            <p>Mock registry entries prepared for future MLflow integration.</p>
          </div>
        </div>
        <DataTable
          columns={[
            { header: 'Model', render: (row) => row.name },
            { header: 'Stage', render: (row: ModelRow) => <ModelStatusBadge stage={row.stage} /> },
            { header: 'Version', render: (row) => row.version },
          ]}
          rows={modelRows}
        />
      </section>
    </div>
  )
}