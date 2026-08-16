import { useQuery } from '@tanstack/react-query'
import { PageHeader } from '../../../components/navigation/PageHeader'
import { DataTable } from '../../../components/common/DataTable'
import { LoadingState } from '../../../components/common/LoadingState'
import { ErrorState } from '../../../components/common/ErrorState'
import { CapabilityGate } from '../../../components/common/CapabilityGate'
import { bookCapabilities } from '../../../config/bookCapabilities'
import { getExperiments } from '../../../services/api/mlopsApi'

export function MLOpsExperimentsPage() {
  const { data, isPending, isError } = useQuery({ queryKey: ['mlops', 'experiments'], queryFn: getExperiments })

  return (
    <div className="page-stack">
      <PageHeader title="Experiments" description="MLflow-ready experiment tracking surface with synthetic runs." />
      <CapabilityGate capability={bookCapabilities.experiments}>
        {isPending ? <LoadingState label="Loading experiments" /> : null}
        {isError ? <ErrorState title="Experiments unavailable" message="We could not load experiment runs. Please try again." /> : null}
        {data ? (
          <section className="panel">
            <DataTable
              filterable
              getRowKey={(row) => row.runId}
              columns={[
                { header: 'Experiment Name', render: (row) => row.experimentName, sortValue: (row) => row.experimentName },
                { header: 'Run ID', render: (row) => row.runId, sortValue: (row) => row.runId },
                { header: 'Model', render: (row) => row.model, sortValue: (row) => row.model },
                { header: 'Dataset Version', render: (row) => row.datasetVersion },
                { header: 'Parameters', render: (row) => row.parameters },
                { header: 'Metric', render: (row) => row.metric },
                { header: 'Created At', render: (row) => row.createdAt, sortValue: (row) => row.createdAt },
              ]}
              rows={data.data.experiments}
            />
          </section>
        ) : null}
      </CapabilityGate>
    </div>
  )
}
