import { PageHeader } from '../../../components/navigation/PageHeader'
import { DataTable } from '../../../components/common/DataTable'
import { mlExperimentsMock } from '../../../mocks/mlops'

export function MLOpsExperimentsPage() {
  return (
    <div className="page-stack">
      <PageHeader title="Experiments" description="MLflow-ready experiment tracking surface with synthetic runs." />
      <section className="panel">
        <DataTable
          columns={[
            { header: 'Experiment Name', render: (row) => row.experimentName },
            { header: 'Run ID', render: (row) => row.runId },
            { header: 'Model', render: (row) => row.model },
            { header: 'Dataset Version', render: (row) => row.datasetVersion },
            { header: 'Parameters', render: (row) => row.parameters },
            { header: 'Metric', render: (row) => row.metric },
            { header: 'Created At', render: (row) => row.createdAt },
          ]}
          rows={mlExperimentsMock}
        />
      </section>
    </div>
  )
}
