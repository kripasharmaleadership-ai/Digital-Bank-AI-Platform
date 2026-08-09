import { PageHeader } from '../../../components/navigation/PageHeader'
import { RiskScoreCard } from '../../../components/common/RiskScoreCard'
import { SectionHeader } from '../../../components/common/SectionHeader'
import { riskScoreBreakdownMock } from '../../../mocks/credit'

export function RiskScoringPage() {
  return (
    <div className="page-stack">
      <PageHeader title="Risk Scoring" description="Mock score decomposition for banking risk analysis." />
      <RiskScoreCard
        score={riskScoreBreakdownMock.compositeScore}
        breakdown={[
          { label: 'Credit Risk', value: riskScoreBreakdownMock.creditRisk },
          { label: 'Behavioral Risk', value: riskScoreBreakdownMock.behavioralRisk },
          { label: 'Payment Risk', value: riskScoreBreakdownMock.paymentRisk },
          { label: 'Account Stability', value: riskScoreBreakdownMock.accountStability },
        ]}
      />
      <section className="panel">
        <SectionHeader title="Score Interpretation" />
        <p>A higher score indicates stronger overall profile stability. This layout is prepared for future model scoring logic.</p>
      </section>
    </div>
  )
}
