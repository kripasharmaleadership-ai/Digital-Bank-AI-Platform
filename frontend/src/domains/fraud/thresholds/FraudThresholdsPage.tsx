import { useQuery } from '@tanstack/react-query'
import { PageHeader } from '../../../components/navigation/PageHeader'
import { SectionHeader } from '../../../components/common/SectionHeader'
import { LoadingState } from '../../../components/common/LoadingState'
import { ErrorState } from '../../../components/common/ErrorState'
import { CapabilityGate } from '../../../components/common/CapabilityGate'
import { bookCapabilities } from '../../../config/bookCapabilities'
import { getFraudMetrics } from '../../../services/api/fraudApi'

export function FraudThresholdsPage() {
  const { data, isPending, isError } = useQuery({ queryKey: ['fraud', 'thresholds'], queryFn: getFraudMetrics })
  const threshold = data?.data

  return (
    <div className="page-stack">
      <PageHeader title="Threshold Optimization" description="Read-only threshold view for future evaluation work." />
      <CapabilityGate capability={bookCapabilities.thresholds}>
        {isPending ? <LoadingState label="Loading threshold metrics" /> : null}
        {isError ? <ErrorState title="Threshold metrics unavailable" message="We could not load fraud threshold metrics. Please try again." /> : null}
        {threshold ? (
          <section className="panel two-column-grid">
            <div>
              <SectionHeader title="Current Threshold" />
              <strong>{threshold.currentThreshold}</strong>
            </div>
            <div>
              <SectionHeader title="Evaluation Summary" />
              <p>Precision: {threshold.precision}</p>
              <p>Recall: {threshold.recall}</p>
              <p>False Positive Rate: {threshold.falsePositiveRate}</p>
              <p>Estimated Fraud Captured: {threshold.estimatedFraudCaptured}</p>
              <p>Estimated Legitimate Transactions Blocked: {threshold.estimatedLegitimateBlocked}</p>
            </div>
          </section>
        ) : null}
      </CapabilityGate>
    </div>
  )
}
