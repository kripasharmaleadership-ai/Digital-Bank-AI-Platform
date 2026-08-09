import { DataTable } from '../../components/DataTable'
import { MetricCard } from '../../components/MetricCard'
import { ModelStatusBadge } from '../../components/ModelStatusBadge'

type ModelRow = {
  name: string
  stage: 'development' | 'staging' | 'production' | 'placeholder'
  version: string
}

const metrics = [
  { label: 'Registered Models', value: '2', hint: 'Placeholder registry' },
  { label: 'Model Health', value: 'Healthy', hint: 'Health checks passing' },
  { label: 'Monitoring', value: 'Enabled', hint: 'Metrics endpoint exposed' },
  { label: 'Recent Experiments', value: '4', hint: 'Future MLflow link' },
  { label: 'Deployment Status', value: 'Local', hint: 'Dev scaffold only' },
]

const rows: ModelRow[] = [
  { name: 'credit-risk-placeholder', stage: 'staging', version: 'v0.1.0' },
  { name: 'fraud-detection-placeholder', stage: 'staging', version: 'v0.1.0' },
]

export function MlOperationsPage() {
  return (
    <div className="page-stack">
      <section className="metrics-grid">
        {metrics.map((metric) => (
          <MetricCard key={metric.label} {...metric} />
        ))}
      </section>
      <section className="panel">
        <h3>Monitoring and Registry</h3>
        <DataTable
          columns={[
            { header: 'Model', render: (row) => row.name },
            { header: 'Stage', render: (row: ModelRow) => <ModelStatusBadge stage={row.stage} /> },
            { header: 'Version', render: (row) => row.version },
          ]}
          rows={rows}
        />
      </section>
    </div>
  )
}