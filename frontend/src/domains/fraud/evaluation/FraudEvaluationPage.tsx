import { useQuery } from '@tanstack/react-query'
import { PageHeader } from '../../../components/navigation/PageHeader'
import { SectionHeader } from '../../../components/common/SectionHeader'
import { DataTable } from '../../../components/common/DataTable'
import { LoadingState } from '../../../components/common/LoadingState'
import { ErrorState } from '../../../components/common/ErrorState'
import { CapabilityGate } from '../../../components/common/CapabilityGate'
import { bookCapabilities } from '../../../config/bookCapabilities'
import { getEvaluation } from '../../../services/api/fraudApi'

const metricLabels: Record<string, string> = {
  accuracy: 'Accuracy',
  precision: 'Precision',
  recall: 'Recall',
  f1: 'F1',
  rocAuc: 'ROC-AUC',
  prAuc: 'PR-AUC',
  businessCost: 'Business Cost',
}

export function FraudEvaluationPage() {
  const { data, isPending, isError } = useQuery({ queryKey: ['fraud', 'evaluation'], queryFn: getEvaluation })
  const evaluation = data?.data

  return (
    <div className="page-stack">
      <PageHeader title="Fraud Model Evaluation" description="Evaluation dashboard for Chapter 7 with comparison table scaffolding." />
      <CapabilityGate capability={bookCapabilities.evaluation}>
        {isPending ? <LoadingState label="Loading evaluation metrics" /> : null}
        {isError ? <ErrorState title="Evaluation unavailable" message="We could not load fraud evaluation metrics. Please try again." /> : null}
        {evaluation ? (
          <>
            <section className="panel stats-grid">
              {Object.entries(evaluation.summary).map(([key, value]) => (
                <div key={key} className="metric-card">
                  <span>{metricLabels[key] ?? key}</span>
                  <strong>{value}</strong>
                </div>
              ))}
            </section>
            <section className="panel">
              <SectionHeader title="Model Comparison" />
              <DataTable
                columns={[
                  { header: 'Model', render: (row) => row.model },
                  { header: 'Version', render: (row) => row.version },
                  { header: 'Precision', render: (row) => row.precision },
                  { header: 'Recall', render: (row) => row.recall },
                  { header: 'PR-AUC', render: (row) => row.prAuc },
                  { header: 'Business Cost', render: (row) => row.businessCost },
                  { header: 'Status', render: (row) => row.status },
                ]}
                rows={evaluation.comparisonRows}
              />
            </section>
            <section className="panel">
              <SectionHeader title="Confusion Matrix" description="Placeholder area for future charting or matrix rendering." />
              <div className="confusion-matrix">
                <div>TP</div><div>FP</div><div>FN</div><div>TN</div>
              </div>
            </section>
          </>
        ) : null}
      </CapabilityGate>
    </div>
  )
}
