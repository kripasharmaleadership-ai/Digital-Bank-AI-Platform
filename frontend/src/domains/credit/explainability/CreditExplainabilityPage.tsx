import { useQuery } from '@tanstack/react-query'
import { PageHeader } from '../../../components/navigation/PageHeader'
import { SectionHeader } from '../../../components/common/SectionHeader'
import { StatusBadge } from '../../../components/common/StatusBadge'
import { LoadingState } from '../../../components/common/LoadingState'
import { ErrorState } from '../../../components/common/ErrorState'
import { CapabilityGate } from '../../../components/common/CapabilityGate'
import { TornadoChart } from '../../../components/charts/TornadoChart'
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
                <div className="factor-chip-list">
                  {explanation.topPositiveFactors.map((item) => (
                    <StatusBadge key={item} label={item} tone="success" />
                  ))}
                </div>
              </div>
            </section>
            <section className="panel two-column-grid">
              <div>
                <SectionHeader title="Top Negative Factors" />
                <div className="factor-chip-list">
                  {explanation.topNegativeFactors.map((item) => (
                    <StatusBadge key={item} label={item} tone="error" />
                  ))}
                </div>
              </div>
              <div>
                <SectionHeader title="Feature Contributions" description="Positive values push toward approval; negative values push away from it." />
                <TornadoChart
                  data={explanation.featureContributions.map((item) => ({ label: item.feature, value: item.contribution }))}
                  positiveTone="success"
                  negativeTone="error"
                />
              </div>
            </section>
          </>
        ) : null}
      </CapabilityGate>
    </div>
  )
}
