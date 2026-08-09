import { useQuery } from '@tanstack/react-query'
import { AlertBanner } from '../../components/common/AlertBanner'
import { ModuleCard } from '../../components/common/ModuleCard'
import { PageHeader } from '../../components/navigation/PageHeader'
import { modules } from '../../components/navigation/moduleConfig'
import { getModels, getMonitoring } from '../../services/api/mlopsApi'

export function DashboardPage() {
  const models = useQuery({ queryKey: ['mlops', 'models'], queryFn: getModels })
  const monitoring = useQuery({ queryKey: ['mlops', 'monitoring'], queryFn: getMonitoring })

  const modelCount = models.data?.data.models.length
  const platformStatus = monitoring.data?.data.modelHealth

  const moduleStats: Record<string, { statValue: string; statLabel: string }> = {
    customers: { statValue: '128,450', statLabel: 'Active customers' },
    credit: { statValue: '368', statLabel: 'Applications under review' },
    fraud: { statValue: '24', statLabel: 'Alerts today' },
    mlops: { statValue: modelCount ? String(modelCount) : '—', statLabel: 'Active models' },
    system: { statValue: platformStatus ?? '—', statLabel: 'Platform status' },
  }

  return (
    <div className="page-stack">
      <PageHeader
        title="Dashboard"
        description="Select a workspace to explore customer, credit, fraud, and ML operations capabilities."
      />
      <AlertBanner
        title="Book scaffold"
        message="This workspace is driven by synthetic banking data and mock service responses so readers can focus on architecture first."
      />
      <section className="module-grid">
        {modules.map((module) => (
          <ModuleCard key={module.key} module={module} {...moduleStats[module.key]} />
        ))}
      </section>
    </div>
  )
}
