import { useQuery } from '@tanstack/react-query'
import { PageHeader } from '../../../components/navigation/PageHeader'
import { SectionHeader } from '../../../components/common/SectionHeader'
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
          <section className="panel two-column-grid">
            <div><SectionHeader title="Status" /><p>{health.modelHealth}</p></div>
            <div><SectionHeader title="Latency" /><p>{health.p95Latency}</p></div>
            <div><SectionHeader title="Error Rate" /><p>{health.errorRate}</p></div>
            <div><SectionHeader title="Predictions Today" /><p>{health.predictionsToday}</p></div>
          </section>
        ) : null}
      </CapabilityGate>
    </div>
  )
}
