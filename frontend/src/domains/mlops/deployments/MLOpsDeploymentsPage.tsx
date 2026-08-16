import { useQuery } from '@tanstack/react-query'
import { PageHeader } from '../../../components/navigation/PageHeader'
import { DataTable } from '../../../components/common/DataTable'
import { StatusBadge } from '../../../components/common/StatusBadge'
import { LoadingState } from '../../../components/common/LoadingState'
import { ErrorState } from '../../../components/common/ErrorState'
import { CapabilityGate } from '../../../components/common/CapabilityGate'
import { bookCapabilities } from '../../../config/bookCapabilities'
import { toneForStatusWord } from '../../../utils/statusTone'
import { getDeployments } from '../../../services/api/mlopsApi'

export function MLOpsDeploymentsPage() {
  const { data, isPending, isError } = useQuery({ queryKey: ['mlops', 'deployments'], queryFn: getDeployments })

  return (
    <div className="page-stack">
      <PageHeader title="Deployments" description="Deployment status across DEV, STAGING, and PRODUCTION." />
      <CapabilityGate capability={bookCapabilities.deployments}>
        {isPending ? <LoadingState label="Loading deployments" /> : null}
        {isError ? <ErrorState title="Deployments unavailable" message="We could not load deployment status. Please try again." /> : null}
        {data ? (
          <section className="panel">
            <DataTable
              filterable
              getRowKey={(row) => `${row.model}-${row.environment}`}
              columns={[
                { header: 'Model', render: (row) => row.model, sortValue: (row) => row.model },
                { header: 'Version', render: (row) => row.version, sortValue: (row) => row.version },
                { header: 'Environment', render: (row) => <StatusBadge label={row.environment} tone={toneForStatusWord(row.environment)} />, sortValue: (row) => row.environment },
                { header: 'Deployment Time', render: (row) => row.deploymentTime, sortValue: (row) => row.deploymentTime },
                { header: 'API Endpoint', render: (row) => row.apiEndpoint },
                { header: 'Status', render: (row) => <StatusBadge label={row.status} tone={toneForStatusWord(row.status)} />, sortValue: (row) => row.status },
              ]}
              rows={data.data.deployments}
            />
          </section>
        ) : null}
      </CapabilityGate>
    </div>
  )
}
