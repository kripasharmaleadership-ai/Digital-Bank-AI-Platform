import { useQuery } from '@tanstack/react-query'
import { PageHeader } from '../../../components/navigation/PageHeader'
import { SectionHeader } from '../../../components/common/SectionHeader'
import { LoadingState } from '../../../components/common/LoadingState'
import { ErrorState } from '../../../components/common/ErrorState'
import { CapabilityGate } from '../../../components/common/CapabilityGate'
import { bookCapabilities } from '../../../config/bookCapabilities'
import { getMonitoring } from '../../../services/api/mlopsApi'

export function MLOpsMonitoringPage() {
  const { data, isPending, isError } = useQuery({ queryKey: ['mlops', 'monitoring'], queryFn: getMonitoring })
  const monitoring = data?.data

  return (
    <div className="page-stack">
      <PageHeader title="Monitoring" description="Operational monitoring summary for predictions, health, and latency." />
      <CapabilityGate capability={bookCapabilities.monitoring}>
        {isPending ? <LoadingState label="Loading monitoring data" /> : null}
        {isError ? <ErrorState title="Monitoring unavailable" message="We could not load monitoring data. Please try again." /> : null}
        {monitoring ? (
          <>
            <section className="metrics-grid">
              <article className="metric-card"><span>Predictions Today</span><strong>{monitoring.predictionsToday}</strong></article>
              <article className="metric-card"><span>Error Rate</span><strong>{monitoring.errorRate}</strong></article>
              <article className="metric-card"><span>p95 Prediction Latency</span><strong>{monitoring.p95Latency}</strong></article>
              <article className="metric-card"><span>Model Health</span><strong>{monitoring.modelHealth}</strong></article>
            </section>
            <section className="panel">
              <SectionHeader title="Recent Alerts" />
              <ul>{monitoring.recentAlerts.map((item) => <li key={item}>{item}</li>)}</ul>
            </section>
          </>
        ) : null}
      </CapabilityGate>
    </div>
  )
}
