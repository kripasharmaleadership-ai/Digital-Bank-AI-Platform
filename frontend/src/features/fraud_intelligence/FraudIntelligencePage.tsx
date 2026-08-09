import { FormEvent, useState } from 'react'
import { requestJson } from '../../api/client'
import { AlertBanner } from '../../components/AlertBanner'
import { PredictionFormShell } from '../../components/PredictionFormShell'

type FraudResponse = {
  data: {
    transaction_id: string
    fraud_probability: number
    decision: string
    threshold: number
    model_version: string
    explanation: string[]
  }
}

export function FraudIntelligencePage() {
  const [result, setResult] = useState<FraudResponse['data'] | null>(null)
  const [error, setError] = useState<string | null>(null)

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)
    const payload = {
      transaction_id: String(formData.get('transaction_id') ?? ''),
      customer_id: String(formData.get('customer_id') ?? ''),
      amount: Number(formData.get('amount')),
      timestamp: String(formData.get('timestamp') ?? ''),
      merchant_category: String(formData.get('merchant_category') ?? ''),
      channel: String(formData.get('channel') ?? ''),
      device_id: String(formData.get('device_id') ?? ''),
      location: String(formData.get('location') ?? ''),
      account_age: Number(formData.get('account_age')),
      transaction_velocity: Number(formData.get('transaction_velocity')),
      historical_behavior_features: { chargeback_ratio: Number(formData.get('chargeback_ratio')) },
    }

    try {
      setError(null)
      const response = await requestJson<FraudResponse>('/api/v1/fraud/predict', {
        method: 'POST',
        body: JSON.stringify(payload),
      })
      setResult(response.data)
    } catch {
      setError('The placeholder fraud endpoint is currently unavailable.')
    }
  }

  return (
    <div className="page-stack">
      {error ? <AlertBanner title="Prediction error" message={error} /> : null}
      <PredictionFormShell
        title="Transaction Risk"
        description="Uses the placeholder backend fraud endpoint to demonstrate the future serving contract."
        onSubmit={handleSubmit}
      >
        <div className="form-grid">
          <label>Transaction ID<input name="transaction_id" defaultValue="txn-2001" /></label>
          <label>Customer ID<input name="customer_id" defaultValue="cust-1001" /></label>
          <label>Amount<input name="amount" type="number" defaultValue={1250} /></label>
          <label>Timestamp<input name="timestamp" defaultValue="2026-08-09T10:00:00Z" /></label>
          <label>Merchant Category<input name="merchant_category" defaultValue="electronics" /></label>
          <label>Channel<input name="channel" defaultValue="ecommerce" /></label>
          <label>Device ID<input name="device_id" defaultValue="device-123" /></label>
          <label>Location<input name="location" defaultValue="US" /></label>
          <label>Account Age<input name="account_age" type="number" defaultValue={14} /></label>
          <label>Velocity<input name="transaction_velocity" type="number" defaultValue={4} /></label>
          <label>Chargeback Ratio<input name="chargeback_ratio" type="number" step="0.001" defaultValue={0.01} /></label>
        </div>
        <div className="form-actions">
          <button type="submit">Run Prediction</button>
        </div>
      </PredictionFormShell>
      {result ? (
        <section className="panel result-panel">
          <h3>Prediction Result</h3>
          <p>Fraud Probability: {result.fraud_probability}</p>
          <p>Decision: {result.decision}</p>
          <p>Threshold: {result.threshold}</p>
          <p>Model Version: {result.model_version}</p>
        </section>
      ) : null}
    </div>
  )
}