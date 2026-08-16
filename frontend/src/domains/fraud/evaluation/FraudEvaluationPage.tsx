import { useQuery } from '@tanstack/react-query'
import { PageHeader } from '../../../components/navigation/PageHeader'
import { SectionHeader } from '../../../components/common/SectionHeader'
import { DataTable } from '../../../components/common/DataTable'
import { MetricCard } from '../../../components/common/MetricCard'
import { StatusBadge } from '../../../components/common/StatusBadge'
import { LoadingState } from '../../../components/common/LoadingState'
import { ErrorState } from '../../../components/common/ErrorState'
import { CapabilityGate } from '../../../components/common/CapabilityGate'
import { ConfusionMatrix } from '../../../components/charts/ConfusionMatrix'
import { bookCapabilities } from '../../../config/bookCapabilities'
import { toneForStatusWord } from '../../../utils/statusTone'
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
            <section className="metrics-grid">
              {Object.entries(evaluation.summary).map(([key, value]) => (
                <MetricCard key={key} label={metricLabels[key] ?? key} value={String(value)} />
              ))}
            </section>
            <section className="panel">
              <SectionHeader title="Model Comparison" />
              <DataTable
                columns={[
                  { header: 'Model', render: (row) => row.model, sortValue: (row) => row.model },
                  { header: 'Version', render: (row) => row.version, sortValue: (row) => row.version },
                  { header: 'Precision', render: (row) => row.precision, sortValue: (row) => row.precision, align: 'right' },
                  { header: 'Recall', render: (row) => row.recall, sortValue: (row) => row.recall, align: 'right' },
                  { header: 'PR-AUC', render: (row) => row.prAuc, sortValue: (row) => row.prAuc, align: 'right' },
                  { header: 'Business Cost', render: (row) => row.businessCost },
                  { header: 'Status', render: (row) => <StatusBadge label={row.status} tone={toneForStatusWord(row.status)} />, sortValue: (row) => row.status },
                ]}
                rows={evaluation.comparisonRows}
                getRowKey={(row) => `${row.model}-${row.version}`}
              />
            </section>
            <section className="panel">
              <SectionHeader title="Confusion Matrix" description="At the current production decision threshold." />
              <ConfusionMatrix
                truePositive={evaluation.confusionMatrix.truePositive}
                falsePositive={evaluation.confusionMatrix.falsePositive}
                falseNegative={evaluation.confusionMatrix.falseNegative}
                trueNegative={evaluation.confusionMatrix.trueNegative}
              />
            </section>
          </>
        ) : null}
      </CapabilityGate>
    </div>
  )
}
