import { FormEvent, useState } from 'react'
import { PageHeader } from '../../../components/navigation/PageHeader'
import { SectionHeader } from '../../../components/common/SectionHeader'
import { PredictionResultCard } from '../../../components/common/PredictionResultCard'
import { RiskBadge } from '../../../components/common/RiskBadge'
import { predictCreditRisk } from '../../../services/api/creditApi'
import type { CreditRiskResult } from '../../../types/banking'

export function CreditRiskPage() {
  const [result, setResult] = useState<CreditRiskResult | null>(null)
  const [loading, setLoading] = useState(false)

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)
    setLoading(true)
    const response = await predictCreditRisk({
      annualIncome: Number(formData.get('annualIncome')),
      employmentLength: Number(formData.get('employmentLength')),
      creditUtilization: Number(formData.get('creditUtilization')),
      existingLoans: Number(formData.get('existingLoans')),
      missedPayments: Number(formData.get('missedPayments')),
      creditHistoryLength: Number(formData.get('creditHistoryLength')),
      monthlyObligations: Number(formData.get('monthlyObligations')),
      accountTenure: Number(formData.get('accountTenure')),
    })
    setResult(response.data)
    setLoading(false)
  }

  const inputs = [
    ['annualIncome', 98000],
    ['employmentLength', 6],
    ['creditUtilization', 0.26],
    ['existingLoans', 2],
    ['missedPayments', 0],
    ['creditHistoryLength', 8],
    ['monthlyObligations', 1800],
    ['accountTenure', 42],
  ] as const

  return (
    <div className="page-stack">
      <PageHeader title="Credit Risk Prediction" description="Professional underwriting form with deterministic mock output." />
      <section className="panel">
        <SectionHeader title="Assessment Inputs" />
        <form className="form-grid" onSubmit={handleSubmit}>
          {inputs.map(([name, value]) => (
            <label key={name}>
              {name}
              <input name={name} type="number" step="any" defaultValue={value} />
            </label>
          ))}
          <div className="form-actions">
            <button type="submit" disabled={loading}>{loading ? 'Assessing...' : 'Run Risk Assessment'}</button>
          </div>
        </form>
      </section>
      {result ? (
        <PredictionResultCard
          title="Credit Risk Result"
          items={[
            { label: 'Default Probability', value: result.defaultProbability },
            { label: 'Risk Level', value: <RiskBadge level={result.riskLevel} /> },
            { label: 'Decision Recommendation', value: result.recommendation },
            { label: 'Model Version', value: result.modelVersion },
            { label: 'Top Risk Factors', value: result.topRiskFactors.join(', ') },
          ]}
        />
      ) : null}
    </div>
  )
}
