import { useQuery } from '@tanstack/react-query'
import { PageHeader } from '../../../components/navigation/PageHeader'
import { RiskScoreCard } from '../../../components/common/RiskScoreCard'
import { SectionHeader } from '../../../components/common/SectionHeader'
import { LoadingState } from '../../../components/common/LoadingState'
import { ErrorState } from '../../../components/common/ErrorState'
import { CapabilityGate } from '../../../components/common/CapabilityGate'
import { bookCapabilities } from '../../../config/bookCapabilities'
import { getRiskScore } from '../../../services/api/creditApi'

export function RiskScoringPage() {
  const { data, isPending, isError } = useQuery({ queryKey: ['credit', 'risk-score'], queryFn: getRiskScore })
  const score = data?.data

  return (
    <div className="page-stack">
      <PageHeader title="Risk Scoring" description="Mock score decomposition for banking risk analysis." />
      <CapabilityGate capability={bookCapabilities.riskScoring}>
        {isPending ? <LoadingState label="Loading risk score" /> : null}
        {isError ? <ErrorState title="Risk score unavailable" message="We could not load the risk score breakdown. Please try again." /> : null}
        {score ? (
          <>
            <RiskScoreCard
              score={score.compositeScore}
              breakdown={[
                { label: 'Credit Risk', value: score.creditRisk },
                { label: 'Behavioral Risk', value: score.behavioralRisk },
                { label: 'Payment Risk', value: score.paymentRisk },
                { label: 'Account Stability', value: score.accountStability },
              ]}
            />
            <section className="panel">
              <SectionHeader title="Score Interpretation" />
              <p>A higher score indicates stronger overall profile stability. This layout is prepared for future model scoring logic.</p>
            </section>
          </>
        ) : null}
      </CapabilityGate>
    </div>
  )
}
