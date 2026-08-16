import { useQuery } from '@tanstack/react-query'
import { PageHeader } from '../../../components/navigation/PageHeader'
import { SectionHeader } from '../../../components/common/SectionHeader'
import { MetricCard } from '../../../components/common/MetricCard'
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
              <MetricCard label="Predictions Today" value={monitoring.predictionsToday.toLocaleString()} trend={monitoring.predictionsHistory} />
              <MetricCard label="Error Rate" value={monitoring.errorRate} trend={monitoring.errorRateHistory} tone="warning" />
              <MetricCard label="p95 Prediction Latency" value={monitoring.p95Latency} trend={monitoring.latencyHistory} />
              <MetricCard label="Model Health" value={monitoring.modelHealth} tone="success" />
            </section>
            <section className="panel">
              <SectionHeader title="Recent Alerts" />
              <ul className="alert-list">
                {monitoring.recentAlerts.map((item) => (
                  <li key={item} className="alert-list-item">
                    {item}
                  </li>
                ))}
              </ul>
            </section>
          </>
        ) : null}
      </CapabilityGate>
    </div>
  )
}
