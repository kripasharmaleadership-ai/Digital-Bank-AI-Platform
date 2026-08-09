import { PageHeader } from '../../../components/navigation/PageHeader'
import { DataTable } from '../../../components/common/DataTable'
import { modelRegistryMock } from '../../../mocks/mlops'

export function MLOpsRegistryPage() {
  return (
    <div className="page-stack">
      <PageHeader title="Model Registry" description="Registry layout with stage and artifact details for the book scaffold." />
      <section className="panel">
        <DataTable
          columns={[
            { header: 'Registered Model', render: (row) => row.registeredModel },
            { header: 'Version', render: (row) => row.version },
            { header: 'Stage', render: (row) => row.stage },
            { header: 'Artifact Location', render: (row) => row.artifactLocation },
            { header: 'Owner', render: (row) => row.owner },
            { header: 'Status', render: (row) => row.status },
          ]}
          rows={modelRegistryMock}
        />
      </section>
    </div>
  )
}
