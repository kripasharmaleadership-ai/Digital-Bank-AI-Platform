import { FormEvent, useState } from 'react'
import { PageHeader } from '../../../components/navigation/PageHeader'
import { SectionHeader } from '../../../components/common/SectionHeader'
import { PredictionResultCard } from '../../../components/common/PredictionResultCard'
import { RiskBadge } from '../../../components/common/RiskBadge'
import { predictChurn } from '../../../services/api/customerApi'
import type { ChurnPredictionResult } from '../../../types/banking'

const initialForm = {
  accountTenure: 36,
  averageMonthlyBalance: 12500,
  numberOfProducts: 3,
  monthlyTransactionCount: 42,
  mobileAppLogins: 18,
  complaintsLast90Days: 0,
  monthsSinceLastTransaction: 1,
  creditCardUsage: 0.34,
}

export function ChurnPredictionPage() {
  const [result, setResult] = useState<ChurnPredictionResult | null>(null)
  const [loading, setLoading] = useState(false)

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)
    setLoading(true)
    const response = await predictChurn({
      accountTenure: Number(formData.get('accountTenure')),
      averageMonthlyBalance: Number(formData.get('averageMonthlyBalance')),
      numberOfProducts: Number(formData.get('numberOfProducts')),
      monthlyTransactionCount: Number(formData.get('monthlyTransactionCount')),
      mobileAppLogins: Number(formData.get('mobileAppLogins')),
      complaintsLast90Days: Number(formData.get('complaintsLast90Days')),
      monthsSinceLastTransaction: Number(formData.get('monthsSinceLastTransaction')),
      creditCardUsage: Number(formData.get('creditCardUsage')),
    })
    setResult(response.data)
    setLoading(false)
  }

  return (
    <div className="page-stack">
      <PageHeader title="Churn Prediction" description="Mock prediction form for future retention model integration." />
      <section className="panel">
        <SectionHeader title="Prediction Inputs" description="All values are synthetic and used only for the learning scaffold." />
        <form className="form-grid" onSubmit={handleSubmit}>
          {Object.entries(initialForm).map(([name, value]) => (
            <label key={name}>
              {name}
              <input name={name} type="number" step="any" defaultValue={value} />
            </label>
          ))}
          <div className="form-actions">
            <button type="submit" disabled={loading}>{loading ? 'Predicting...' : 'Predict Churn'}</button>
          </div>
        </form>
      </section>
      {result ? (
        <PredictionResultCard
          title="Churn Result"
          items={[
            { label: 'Churn Probability', value: result.probability },
            { label: 'Risk Category', value: <RiskBadge level={result.riskCategory} /> },
            { label: 'Recommendation', value: result.recommendation },
            { label: 'Model Version', value: result.modelVersion },
            { label: 'Top Drivers', value: result.topDrivers.join(', ') },
          ]}
        />
      ) : null}
    </div>
  )
}
