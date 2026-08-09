import { AlertBanner } from '../../components/common/AlertBanner'
import { DataTable } from '../../components/common/DataTable'
import { MetricCard } from '../../components/common/MetricCard'
import { PageHeader } from '../../components/navigation/PageHeader'
import { SectionHeader } from '../../components/common/SectionHeader'
import { bookCapabilities } from '../../config/bookCapabilities'
import { mlModelsMock, monitoringMock } from '../../mocks/mlops'

const dashboardMetrics = [
  { label: 'Total Customers', value: '128,450', hint: 'Active retail and commercial relationships' },
  { label: 'Transactions Today', value: '1.82M', hint: 'Across cards, transfers, and deposits' },
  { label: 'Fraud Alerts', value: '24', hint: 'Queued for operations review' },
  { label: 'Credit Applications Under Review', value: '368', hint: 'Manual and automated decisions' },
  { label: 'Active ML Models', value: '4', hint: 'Registered banking models' },
  { label: 'Models in Warning State', value: '1', hint: 'Requires monitoring attention' },
]

export function DashboardPage() {
  return (
    <div className="page-stack">
      <PageHeader
        title="Dashboard"
        description="Unified view of customer, credit, fraud, and ML operations for the Digital Bank AI Platform."
      />
      <AlertBanner
        title="Book scaffold"
        message="This dashboard is driven by synthetic banking data and mock service responses so readers can focus on architecture first."
      />
      <section className="metrics-grid">
        {dashboardMetrics.map((metric) => (
          <MetricCard key={metric.label} {...metric} />
        ))}
      </section>
      <section className="summary-grid">
        <article className="panel"><SectionHeader title="Customer Intelligence Summary" description={bookCapabilities.customer360.summary} /><p>Healthy engagement across digital-first customers with stable relationship depth.</p></article>
        <article className="panel"><SectionHeader title="Credit Intelligence Summary" description={bookCapabilities.creditRisk.summary} /><p>Portfolio risk remains controlled with conservative underwriting signals.</p></article>
        <article className="panel"><SectionHeader title="Fraud Intelligence Summary" description={bookCapabilities.fraudDetection.summary} /><p>Fraud controls are tuned to favor review over false blocks.</p></article>
        <article className="panel"><SectionHeader title="ML Operations Summary" description={bookCapabilities.monitoring.summary} /><p>Model health and deployment posture are visible across the platform.</p></article>
      </section>
      <section className="panel">
        <SectionHeader title="Active Models" description="Mock registry snapshot for the banking platform." />
        <DataTable
          columns={[
            { header: 'Model', render: (row) => row.modelName },
            { header: 'Domain', render: (row) => row.domain },
            { header: 'Version', render: (row) => row.version },
            { header: 'Stage', render: (row) => row.stage },
            { header: 'Health', render: (row) => row.healthStatus },
          ]}
          rows={mlModelsMock}
        />
      </section>
      <section className="panel">
        <SectionHeader title="Platform Health" description="Operational indicators surfaced for learners and future chapters." />
        <div className="health-strip">
          <div><span>Predictions Today</span><strong>{monitoringMock.predictionsToday}</strong></div>
          <div><span>Error Rate</span><strong>{monitoringMock.errorRate}</strong></div>
          <div><span>p95 Latency</span><strong>{monitoringMock.p95Latency}</strong></div>
          <div><span>Model Health</span><strong>{monitoringMock.modelHealth}</strong></div>
        </div>
      </section>
    </div>
  )
}
