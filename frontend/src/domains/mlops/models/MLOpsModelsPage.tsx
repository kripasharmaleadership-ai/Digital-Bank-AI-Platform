import { PageHeader } from '../../../components/navigation/PageHeader'
import { DataTable } from '../../../components/common/DataTable'
import { mlModelsMock } from '../../../mocks/mlops'

export function MLOpsModelsPage() {
  return (
    <div className="page-stack">
      <PageHeader title="Models" description="Shared registry overview for banking models across business domains." />
      <section className="panel">
        <DataTable
          columns={[
            { header: 'Model Name', render: (row) => row.modelName },
            { header: 'Business Domain', render: (row) => row.domain },
            { header: 'Version', render: (row) => row.version },
            { header: 'Stage', render: (row) => row.stage },
            { header: 'Primary Metric', render: (row) => row.primaryMetric },
            { header: 'Last Updated', render: (row) => row.lastUpdated },
            { header: 'Health Status', render: (row) => row.healthStatus },
          ]}
          rows={mlModelsMock}
        />
      </section>
    </div>
  )
}
