import { FormEvent, useState } from 'react'
import { PageHeader } from '../../../components/navigation/PageHeader'
import { SectionHeader } from '../../../components/common/SectionHeader'
import { PredictionResultCard } from '../../../components/common/PredictionResultCard'
import { RiskBadge } from '../../../components/common/RiskBadge'
import { predictFraud } from '../../../services/api/fraudApi'
import type { FraudPredictionResult } from '../../../types/banking'

export function FraudDetectionPage() {
  const [result, setResult] = useState<FraudPredictionResult | null>(null)
  const [loading, setLoading] = useState(false)

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)
    setLoading(true)
    const response = await predictFraud({
      transactionAmount: Number(formData.get('transactionAmount')),
      channel: String(formData.get('channel')),
      merchantCategory: String(formData.get('merchantCategory')),
      deviceTrust: Number(formData.get('deviceTrust')),
      locationRisk: Number(formData.get('locationRisk')),
      accountAge: Number(formData.get('accountAge')),
      transactionVelocity: Number(formData.get('transactionVelocity')),
      timeSincePreviousTransaction: Number(formData.get('timeSincePreviousTransaction')),
    })
    setResult(response.data)
    setLoading(false)
  }

  const inputs = [
    ['transactionAmount', 1250],
    ['channel', 'ecommerce'],
    ['merchantCategory', 'electronics'],
    ['deviceTrust', 0.82],
    ['locationRisk', 0.14],
    ['accountAge', 18],
    ['transactionVelocity', 4],
    ['timeSincePreviousTransaction', 36],
  ] as const

  return (
    <div className="page-stack">
      <PageHeader title="Fraud Detection" description="Mock transaction risk form for future fraud model serving." />
      <section className="panel">
        <SectionHeader title="Transaction Inputs" />
        <form className="form-grid" onSubmit={handleSubmit}>
          {inputs.map(([name, value]) => (
            <label key={name}>
              {name}
              <input name={name} type={typeof value === 'number' ? 'number' : 'text'} step="any" defaultValue={value} />
            </label>
          ))}
          <div className="form-actions">
            <button type="submit" disabled={loading}>{loading ? 'Evaluating...' : 'Run Fraud Check'}</button>
          </div>
        </form>
      </section>
      {result ? (
        <PredictionResultCard
          title="Fraud Result"
          items={[
            { label: 'Fraud Probability', value: result.fraudProbability },
            { label: 'Decision', value: <RiskBadge level={result.decision === 'ALLOW' ? 'LOW' : result.decision === 'REVIEW' ? 'MEDIUM' : 'HIGH'} /> },
            { label: 'Decision Threshold', value: result.threshold },
            { label: 'Model Version', value: result.modelVersion },
            { label: 'Top Risk Signals', value: result.topRiskSignals.join(', ') },
          ]}
        />
      ) : null}
    </div>
  )
}
