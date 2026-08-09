import { PageHeader } from '../../../components/navigation/PageHeader'
import { SectionHeader } from '../../../components/common/SectionHeader'
import { DataTable } from '../../../components/common/DataTable'
import { fraudEvaluationMock } from '../../../mocks/fraud'

export function FraudEvaluationPage() {
  return (
    <div className="page-stack">
      <PageHeader title="Fraud Model Evaluation" description="Evaluation dashboard for Chapter 7 with comparison table scaffolding." />
      <section className="panel stats-grid">
        {Object.entries(fraudEvaluationMock.summary).map(([label, value]) => (
          <div key={label} className="metric-card">
            <span>{label}</span>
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
          rows={fraudEvaluationMock.comparisonRows}
        />
      </section>
      <section className="panel">
        <SectionHeader title="Confusion Matrix" description="Placeholder area for future charting or matrix rendering." />
        <div className="confusion-matrix">
          <div>TP</div><div>FP</div><div>FN</div><div>TN</div>
        </div>
      </section>
    </div>
  )
}
