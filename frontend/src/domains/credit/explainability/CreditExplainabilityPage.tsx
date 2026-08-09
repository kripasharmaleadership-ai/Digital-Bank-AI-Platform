import { useQuery } from '@tanstack/react-query'
import { PageHeader } from '../../../components/navigation/PageHeader'
import { SectionHeader } from '../../../components/common/SectionHeader'
import { DataTable } from '../../../components/common/DataTable'
import { LoadingState } from '../../../components/common/LoadingState'
import { ErrorState } from '../../../components/common/ErrorState'
import { CapabilityGate } from '../../../components/common/CapabilityGate'
import { bookCapabilities } from '../../../config/bookCapabilities'
import { getExplainability } from '../../../services/api/creditApi'

export function CreditExplainabilityPage() {
  const { data, isPending, isError } = useQuery({ queryKey: ['credit', 'explainability'], queryFn: getExplainability })
  const explanation = data?.data

  return (
    <div className="page-stack">
      <PageHeader title="Explainability" description="Prepared for future SHAP-based explanations without introducing that complexity now." />
      <CapabilityGate capability={bookCapabilities.explainability}>
        {isPending ? <LoadingState label="Loading explanation" /> : null}
        {isError ? <ErrorState title="Explanation unavailable" message="We could not load the model explanation. Please try again." /> : null}
        {explanation ? (
          <>
            <section className="panel two-column-grid">
              <div>
                <SectionHeader title="Prediction" />
                <p>{explanation.prediction}</p>
                <p>Model version: {explanation.modelVersion}</p>
                <p>Timestamp: {explanation.explanationTimestamp}</p>
              </div>
              <div>
                <SectionHeader title="Top Positive Factors" />
                <ul>{explanation.topPositiveFactors.map((item) => <li key={item}>{item}</li>)}</ul>
              </div>
            </section>
            <section className="panel two-column-grid">
              <div>
                <SectionHeader title="Top Negative Factors" />
                <ul>{explanation.topNegativeFactors.map((item) => <li key={item}>{item}</li>)}</ul>
              </div>
              <div>
                <SectionHeader title="Feature Contribution Placeholders" />
                <DataTable
                  columns={[
                    { header: 'Feature', render: (row) => row.feature },
                    { header: 'Contribution', render: (row) => row.contribution },
                  ]}
                  rows={explanation.featureContributions}
                />
              </div>
            </section>
          </>
        ) : null}
      </CapabilityGate>
    </div>
  )
}
