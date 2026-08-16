import { useQuery } from '@tanstack/react-query'
import { PageHeader } from '../../../components/navigation/PageHeader'
import { DataTable } from '../../../components/common/DataTable'
import { StatusBadge } from '../../../components/common/StatusBadge'
import { LoadingState } from '../../../components/common/LoadingState'
import { ErrorState } from '../../../components/common/ErrorState'
import { CapabilityGate } from '../../../components/common/CapabilityGate'
import { bookCapabilities } from '../../../config/bookCapabilities'
import { toneForStatusWord } from '../../../utils/statusTone'
import { getRetraining } from '../../../services/api/mlopsApi'

export function MLOpsRetrainingPage() {
  const { data, isPending, isError } = useQuery({ queryKey: ['mlops', 'retraining'], queryFn: getRetraining })

  return (
    <div className="page-stack">
      <PageHeader title="Retraining" description="Retraining workflow scaffold with clear future trigger types." />
      <CapabilityGate capability={bookCapabilities.retraining}>
        {isPending ? <LoadingState label="Loading retraining status" /> : null}
        {isError ? <ErrorState title="Retraining status unavailable" message="We could not load retraining status. Please try again." /> : null}
        {data ? (
          <section className="panel">
            <DataTable
              filterable
              getRowKey={(row) => row.model}
              columns={[
                { header: 'Model', render: (row) => row.model, sortValue: (row) => row.model },
                { header: 'Last Training Date', render: (row) => row.lastTrainingDate, sortValue: (row) => row.lastTrainingDate },
                { header: 'Last Evaluation', render: (row) => row.lastEvaluation, sortValue: (row) => row.lastEvaluation },
                { header: 'Trigger Type', render: (row) => row.triggerType, sortValue: (row) => row.triggerType },
                {
                  header: 'Retraining Status',
                  render: (row) => <StatusBadge label={row.retrainingStatus} tone={toneForStatusWord(row.retrainingStatus)} />,
                  sortValue: (row) => row.retrainingStatus,
                },
                { header: 'Candidate Model', render: (row) => row.candidateModel },
              ]}
              rows={data.data.retraining}
            />
          </section>
        ) : null}
      </CapabilityGate>
    </div>
  )
}
