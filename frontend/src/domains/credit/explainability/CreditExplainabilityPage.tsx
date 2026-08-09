import { PageHeader } from '../../../components/navigation/PageHeader'
import { SectionHeader } from '../../../components/common/SectionHeader'
import { DataTable } from '../../../components/common/DataTable'
import { explainabilityMock } from '../../../mocks/credit'

export function CreditExplainabilityPage() {
  return (
    <div className="page-stack">
      <PageHeader title="Explainability" description="Prepared for future SHAP-based explanations without introducing that complexity now." />
      <section className="panel two-column-grid">
        <div>
          <SectionHeader title="Prediction" />
          <p>{explainabilityMock.prediction}</p>
          <p>Model version: {explainabilityMock.modelVersion}</p>
          <p>Timestamp: {explainabilityMock.explanationTimestamp}</p>
        </div>
        <div>
          <SectionHeader title="Top Positive Factors" />
          <ul>{explainabilityMock.topPositiveFactors.map((item) => <li key={item}>{item}</li>)}</ul>
        </div>
      </section>
      <section className="panel two-column-grid">
        <div>
          <SectionHeader title="Top Negative Factors" />
          <ul>{explainabilityMock.topNegativeFactors.map((item) => <li key={item}>{item}</li>)}</ul>
        </div>
        <div>
          <SectionHeader title="Feature Contribution Placeholders" />
          <DataTable columns={[{ header: 'Feature', render: (row) => row.feature }, { header: 'Contribution', render: (row) => row.contribution }]} rows={explainabilityMock.featureContributions} />
        </div>
      </section>
    </div>
  )
}
