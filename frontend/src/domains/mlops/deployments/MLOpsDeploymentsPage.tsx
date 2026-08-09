import { PageHeader } from '../../../components/navigation/PageHeader'
import { DataTable } from '../../../components/common/DataTable'
import { deploymentsMock } from '../../../mocks/mlops'

export function MLOpsDeploymentsPage() {
  return (
    <div className="page-stack">
      <PageHeader title="Deployments" description="Deployment status across DEV, STAGING, and PRODUCTION." />
      <section className="panel">
        <DataTable
          columns={[
            { header: 'Model', render: (row) => row.model },
            { header: 'Version', render: (row) => row.version },
            { header: 'Environment', render: (row) => row.environment },
            { header: 'Deployment Time', render: (row) => row.deploymentTime },
            { header: 'API Endpoint', render: (row) => row.apiEndpoint },
            { header: 'Status', render: (row) => row.status },
          ]}
          rows={deploymentsMock}
        />
      </section>
    </div>
  )
}
