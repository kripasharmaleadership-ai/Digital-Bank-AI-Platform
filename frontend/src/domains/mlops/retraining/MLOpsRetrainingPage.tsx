import { PageHeader } from '../../../components/navigation/PageHeader'
import { DataTable } from '../../../components/common/DataTable'
import { retrainingMock } from '../../../mocks/mlops'

export function MLOpsRetrainingPage() {
  return (
    <div className="page-stack">
      <PageHeader title="Retraining" description="Retraining workflow scaffold with clear future trigger types." />
      <section className="panel">
        <DataTable
          columns={[
            { header: 'Model', render: (row) => row.model },
            { header: 'Last Training Date', render: (row) => row.lastTrainingDate },
            { header: 'Last Evaluation', render: (row) => row.lastEvaluation },
            { header: 'Trigger Type', render: (row) => row.triggerType },
            { header: 'Retraining Status', render: (row) => row.retrainingStatus },
            { header: 'Candidate Model', render: (row) => row.candidateModel },
          ]}
          rows={retrainingMock}
        />
      </section>
    </div>
  )
}
