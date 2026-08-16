import { useQuery } from '@tanstack/react-query'
import { AlertBanner } from '../../components/common/AlertBanner'
import { ModuleCard } from '../../components/common/ModuleCard'
import { MetricCard } from '../../components/common/MetricCard'
import { PageHeader } from '../../components/navigation/PageHeader'
import { modules } from '../../components/navigation/moduleConfig'
import { getModels, getMonitoring } from '../../services/api/mlopsApi'

const MODULE_STAT_TRENDS: Record<string, number[]> = {
  customers: [118000, 120500, 121800, 123600, 124900, 126100, 127400, 128450],
  credit: [301, 312, 298, 330, 345, 352, 360, 368],
  fraud: [31, 28, 26, 30, 22, 19, 21, 24],
}

export function DashboardPage() {
  const models = useQuery({ queryKey: ['mlops', 'models'], queryFn: getModels })
  const monitoring = useQuery({ queryKey: ['mlops', 'monitoring'], queryFn: getMonitoring })

  const modelCount = models.data?.data.models.length
  const monitoringData = monitoring.data?.data
  const platformStatus = monitoringData?.modelHealth

  const moduleStats: Record<string, { statValue: string; statLabel: string; trend?: number[] }> = {
    customers: { statValue: '128,450', statLabel: 'Active customers', trend: MODULE_STAT_TRENDS.customers },
    credit: { statValue: '368', statLabel: 'Applications under review', trend: MODULE_STAT_TRENDS.credit },
    fraud: { statValue: '24', statLabel: 'Alerts today', trend: MODULE_STAT_TRENDS.fraud },
    mlops: { statValue: modelCount ? String(modelCount) : '—', statLabel: 'Active models' },
    system: { statValue: platformStatus ?? '—', statLabel: 'Platform status' },
  }

  return (
    <div className="page-stack">
      <PageHeader
        title="Dashboard"
        description="Here's what's happening across customer, credit, fraud, and ML operations today."
      />
      <AlertBanner
        title="Book scaffold"
        message="This workspace is driven by synthetic banking data and mock service responses so readers can focus on architecture first."
      />
      <section className="metrics-grid">
        <MetricCard
          label="Predictions today"
          value={monitoringData ? monitoringData.predictionsToday.toLocaleString() : '—'}
          hint="Across all production models"
          trend={monitoringData?.predictionsHistory}
        />
        <MetricCard
          label="Error rate"
          value={monitoringData?.errorRate ?? '—'}
          hint="Trailing 12-window average"
          trend={monitoringData?.errorRateHistory}
          tone="warning"
        />
        <MetricCard
          label="P95 latency"
          value={monitoringData?.p95Latency ?? '—'}
          hint="Model-serving response time"
          trend={monitoringData?.latencyHistory}
        />
      </section>
      <section className="module-grid">
        {modules.map((module) => (
          <ModuleCard key={module.key} module={module} {...moduleStats[module.key]} />
        ))}
      </section>
    </div>
  )
}
