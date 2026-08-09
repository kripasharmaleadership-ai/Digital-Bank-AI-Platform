import { PageHeader } from '../../../components/navigation/PageHeader'
import { SectionHeader } from '../../../components/common/SectionHeader'
import { monitoringMock } from '../../../mocks/mlops'

export function PlatformHealthPage() {
  return (
    <div className="page-stack">
      <PageHeader title="Platform Health" description="System health summary for the unified banking console." />
      <section className="panel two-column-grid">
        <div><SectionHeader title="Status" /><p>{monitoringMock.modelHealth}</p></div>
        <div><SectionHeader title="Latency" /><p>{monitoringMock.p95Latency}</p></div>
        <div><SectionHeader title="Error Rate" /><p>{monitoringMock.errorRate}</p></div>
        <div><SectionHeader title="Predictions Today" /><p>{monitoringMock.predictionsToday}</p></div>
      </section>
    </div>
  )
}
