import { PageHeader } from '../../../components/navigation/PageHeader'
import { SectionHeader } from '../../../components/common/SectionHeader'
import { thresholdMock } from '../../../mocks/fraud'

export function FraudThresholdsPage() {
  return (
    <div className="page-stack">
      <PageHeader title="Threshold Optimization" description="Read-only threshold view for future evaluation work." />
      <section className="panel two-column-grid">
        <div>
          <SectionHeader title="Current Threshold" />
          <strong>{thresholdMock.currentThreshold}</strong>
        </div>
        <div>
          <SectionHeader title="Evaluation Summary" />
          <p>Precision: {thresholdMock.precision}</p>
          <p>Recall: {thresholdMock.recall}</p>
          <p>False Positive Rate: {thresholdMock.falsePositiveRate}</p>
          <p>Estimated Fraud Captured: {thresholdMock.estimatedFraudCaptured}</p>
          <p>Estimated Legitimate Transactions Blocked: {thresholdMock.estimatedLegitimateBlocked}</p>
        </div>
      </section>
    </div>
  )
}
