import { PageHeader } from '../../../components/navigation/PageHeader'
import { SectionHeader } from '../../../components/common/SectionHeader'
import { monitoringMock } from '../../../mocks/mlops'

export function MLOpsMonitoringPage() {
  return (
    <div className="page-stack">
      <PageHeader title="Monitoring" description="Operational monitoring summary for predictions, health, and latency." />
      <section className="metrics-grid">
        <article className="metric-card"><span>Predictions Today</span><strong>{monitoringMock.predictionsToday}</strong></article>
        <article className="metric-card"><span>Error Rate</span><strong>{monitoringMock.errorRate}</strong></article>
        <article className="metric-card"><span>p95 Prediction Latency</span><strong>{monitoringMock.p95Latency}</strong></article>
        <article className="metric-card"><span>Model Health</span><strong>{monitoringMock.modelHealth}</strong></article>
      </section>
      <section className="panel">
        <SectionHeader title="Recent Alerts" />
        <ul>{monitoringMock.recentAlerts.map((item) => <li key={item}>{item}</li>)}</ul>
      </section>
    </div>
  )
}
