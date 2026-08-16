import { useQuery } from '@tanstack/react-query'
import { PageHeader } from '../../../components/navigation/PageHeader'
import { MetricCard } from '../../../components/common/MetricCard'
import { LoadingState } from '../../../components/common/LoadingState'
import { ErrorState } from '../../../components/common/ErrorState'
import { CapabilityGate } from '../../../components/common/CapabilityGate'
import { bookCapabilities } from '../../../config/bookCapabilities'
import { getMonitoring } from '../../../services/api/mlopsApi'

export function PlatformHealthPage() {
  const { data, isPending, isError } = useQuery({ queryKey: ['mlops', 'monitoring'], queryFn: getMonitoring })
  const health = data?.data

  return (
    <div className="page-stack">
      <PageHeader title="Platform Health" description="System health summary for the unified banking console." />
      <CapabilityGate capability={bookCapabilities.health}>
        {isPending ? <LoadingState label="Loading platform health" /> : null}
        {isError ? <ErrorState title="Platform health unavailable" message="We could not load system health data. Please try again." /> : null}
        {health ? (
          <section className="stats-grid">
            <MetricCard label="Status" value={health.modelHealth} tone="success" />
            <MetricCard label="Latency" value={health.p95Latency} trend={health.latencyHistory} />
            <MetricCard label="Error Rate" value={health.errorRate} trend={health.errorRateHistory} tone="warning" />
            <MetricCard label="Predictions Today" value={health.predictionsToday.toLocaleString()} trend={health.predictionsHistory} />
          </section>
        ) : null}
      </CapabilityGate>
    </div>
  )
}
