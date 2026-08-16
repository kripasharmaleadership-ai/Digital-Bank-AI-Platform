import { useQuery } from '@tanstack/react-query'
import { PageHeader } from '../../../components/navigation/PageHeader'
import { DataTable } from '../../../components/common/DataTable'
import { StatusBadge } from '../../../components/common/StatusBadge'
import { LoadingState } from '../../../components/common/LoadingState'
import { ErrorState } from '../../../components/common/ErrorState'
import { CapabilityGate } from '../../../components/common/CapabilityGate'
import { bookCapabilities } from '../../../config/bookCapabilities'
import { toneForStatusWord } from '../../../utils/statusTone'
import { getRegistry } from '../../../services/api/mlopsApi'

export function MLOpsRegistryPage() {
  const { data, isPending, isError } = useQuery({ queryKey: ['mlops', 'registry'], queryFn: getRegistry })

  return (
    <div className="page-stack">
      <PageHeader title="Model Registry" description="Registry layout with stage and artifact details for the book scaffold." />
      <CapabilityGate capability={bookCapabilities.registry}>
        {isPending ? <LoadingState label="Loading registry" /> : null}
        {isError ? <ErrorState title="Registry unavailable" message="We could not load the model registry. Please try again." /> : null}
        {data ? (
          <section className="panel">
            <DataTable
              filterable
              getRowKey={(row) => `${row.registeredModel}-${row.version}`}
              columns={[
                { header: 'Registered Model', render: (row) => row.registeredModel, sortValue: (row) => row.registeredModel },
                { header: 'Version', render: (row) => row.version, sortValue: (row) => row.version },
                { header: 'Stage', render: (row) => <StatusBadge label={row.stage} tone={toneForStatusWord(row.stage)} />, sortValue: (row) => row.stage },
                { header: 'Artifact Location', render: (row) => row.artifactLocation },
                { header: 'Owner', render: (row) => row.owner, sortValue: (row) => row.owner },
                { header: 'Status', render: (row) => <StatusBadge label={row.status} tone={toneForStatusWord(row.status)} />, sortValue: (row) => row.status },
              ]}
              rows={data.data.models}
            />
          </section>
        ) : null}
      </CapabilityGate>
    </div>
  )
}
