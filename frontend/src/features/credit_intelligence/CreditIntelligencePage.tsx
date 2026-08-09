import { FormEvent, useState } from 'react'
import { requestJson } from '../../api/client'
import { AlertBanner } from '../../components/AlertBanner'
import { PredictionFormShell } from '../../components/PredictionFormShell'

type CreditResponse = {
  data: {
    customer_id: string
    risk_probability: number
    risk_category: string
    recommendation: string
    model_version: string
    top_risk_factors: string[]
  }
}

export function CreditIntelligencePage() {
  const [result, setResult] = useState<CreditResponse['data'] | null>(null)
  const [error, setError] = useState<string | null>(null)

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)
    const payload = {
      customer_id: String(formData.get('customer_id') ?? ''),
      age: Number(formData.get('age')),
      annual_income: Number(formData.get('annual_income')),
      employment_length: Number(formData.get('employment_length')),
      credit_utilization: Number(formData.get('credit_utilization')),
      existing_loans: Number(formData.get('existing_loans')),
      missed_payments: Number(formData.get('missed_payments')),
      credit_history_length: Number(formData.get('credit_history_length')),
    }

    try {
      setError(null)
      const response = await requestJson<CreditResponse>('/api/v1/credit/risk/predict', {
        method: 'POST',
        body: JSON.stringify(payload),
      })
      setResult(response.data)
    } catch {
      setError('The placeholder credit endpoint is currently unavailable.')
    }
  }

  return (
    <div className="page-stack">
      {error ? <AlertBanner title="Prediction error" message={error} /> : null}
      <PredictionFormShell
        title="Credit Risk Prediction"
        description="Calls the placeholder backend endpoint and returns a deterministic scaffold response."
        onSubmit={handleSubmit}
      >
        <div className="form-grid">
          <label>Customer ID<input name="customer_id" defaultValue="cust-1001" /></label>
          <label>Age<input name="age" type="number" defaultValue={42} /></label>
          <label>Annual Income<input name="annual_income" type="number" defaultValue={82000} /></label>
          <label>Employment Length<input name="employment_length" type="number" defaultValue={7} /></label>
          <label>Credit Utilization<input name="credit_utilization" type="number" step="0.01" defaultValue={0.41} /></label>
          <label>Existing Loans<input name="existing_loans" type="number" defaultValue={2} /></label>
          <label>Missed Payments<input name="missed_payments" type="number" defaultValue={0} /></label>
          <label>Credit History Length<input name="credit_history_length" type="number" defaultValue={12} /></label>
        </div>
        <div className="form-actions">
          <button type="submit">Run Prediction</button>
        </div>
      </PredictionFormShell>
      {result ? (
        <section className="panel result-panel">
          <h3>Prediction Result</h3>
          <p>Risk Score: {result.risk_probability}</p>
          <p>Risk Category: {result.risk_category}</p>
          <p>Recommendation: {result.recommendation}</p>
          <p>Model Version: {result.model_version}</p>
        </section>
      ) : null}
    </div>
  )
}