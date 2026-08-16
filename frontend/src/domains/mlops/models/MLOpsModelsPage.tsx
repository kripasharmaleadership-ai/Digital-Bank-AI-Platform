import { useQuery } from '@tanstack/react-query'
import { PageHeader } from '../../../components/navigation/PageHeader'
import { DataTable } from '../../../components/common/DataTable'
import { StatusBadge } from '../../../components/common/StatusBadge'
import { LoadingState } from '../../../components/common/LoadingState'
import { ErrorState } from '../../../components/common/ErrorState'
import { CapabilityGate } from '../../../components/common/CapabilityGate'
import { bookCapabilities } from '../../../config/bookCapabilities'
import { toneForStatusWord } from '../../../utils/statusTone'
import { getModels } from '../../../services/api/mlopsApi'

export function MLOpsModelsPage() {
  const { data, isPending, isError } = useQuery({ queryKey: ['mlops', 'models'], queryFn: getModels })

  return (
    <div className="page-stack">
      <PageHeader title="Models" description="Shared registry overview for banking models across business domains." />
      <CapabilityGate capability={bookCapabilities.models}>
        {isPending ? <LoadingState label="Loading models" /> : null}
        {isError ? <ErrorState title="Models unavailable" message="We could not load the model list. Please try again." /> : null}
        {data ? (
          <section className="panel">
            <DataTable
              filterable
              getRowKey={(row) => row.modelName}
              columns={[
                { header: 'Model Name', render: (row) => row.modelName, sortValue: (row) => row.modelName },
                { header: 'Business Domain', render: (row) => row.domain, sortValue: (row) => row.domain },
                { header: 'Version', render: (row) => row.version, sortValue: (row) => row.version },
                { header: 'Stage', render: (row) => <StatusBadge label={row.stage} tone={toneForStatusWord(row.stage)} />, sortValue: (row) => row.stage },
                { header: 'Primary Metric', render: (row) => row.primaryMetric },
                { header: 'Last Updated', render: (row) => row.lastUpdated, sortValue: (row) => row.lastUpdated },
                {
                  header: 'Health Status',
                  render: (row) => <StatusBadge label={row.healthStatus} tone={toneForStatusWord(row.healthStatus)} />,
                  sortValue: (row) => row.healthStatus,
                },
              ]}
              rows={data.data.models}
            />
          </section>
        ) : null}
      </CapabilityGate>
    </div>
  )
}
