import { useRef, useState, type FormEvent } from 'react'
import { useMutation } from '@tanstack/react-query'
import { PageHeader } from '../../../components/navigation/PageHeader'
import { SectionHeader } from '../../../components/common/SectionHeader'
import { PredictionResultCard } from '../../../components/common/PredictionResultCard'
import { StatusBadge } from '../../../components/common/StatusBadge'
import { ErrorState } from '../../../components/common/ErrorState'
import { ConfirmationDialog } from '../../../components/common/ConfirmationDialog'
import { NumberField, type NumberFieldSpec } from '../../../components/forms/NumberField'
import { SelectField } from '../../../components/forms/SelectField'
import { RadialGauge } from '../../../components/charts/RadialGauge'
import { TornadoChart } from '../../../components/charts/TornadoChart'
import { predictFraud } from '../../../services/api/fraudApi'
import { useToast } from '../../../app/providers/ToastProvider'
import type { FraudPredictionResult } from '../../../types/banking'

const channelOptions = ['ecommerce', 'point_of_sale', 'atm', 'mobile', 'wire_transfer']
const merchantCategoryOptions = ['electronics', 'groceries', 'travel', 'gaming', 'utilities', 'cash_advance']

const numberFields: NumberFieldSpec[] = [
  { name: 'transactionAmount', label: 'Transaction Amount ($)', defaultValue: 1250, min: 0 },
  { name: 'deviceTrust', label: 'Device Trust (0-1)', defaultValue: 0.82, min: 0, max: 1, step: 0.01 },
  { name: 'locationRisk', label: 'Location Risk (0-1)', defaultValue: 0.14, min: 0, max: 1, step: 0.01 },
  { name: 'accountAge', label: 'Account Age (months)', defaultValue: 18, min: 0, step: 1 },
  { name: 'transactionVelocity', label: 'Transaction Velocity (txns/hour)', defaultValue: 4, min: 0, step: 1 },
  { name: 'timeSincePreviousTransaction', label: 'Time Since Previous Transaction (min)', defaultValue: 36, min: 0, step: 1 },
]

const decisionTone: Record<FraudPredictionResult['decision'], 'success' | 'warning' | 'error'> = {
  ALLOW: 'success',
  REVIEW: 'warning',
  BLOCK: 'error',
}

export function FraudDetectionPage() {
  const { showToast } = useToast()
  const formRef = useRef<HTMLFormElement>(null)
  const [confirmResetOpen, setConfirmResetOpen] = useState(false)
  const mutation = useMutation({
    mutationFn: predictFraud,
    onSuccess: (response) => showToast(response.data.decision === 'BLOCK' ? 'error' : 'success', `Fraud check complete: ${response.data.decision}`),
    onError: () => showToast('error', 'Could not evaluate this transaction'),
  })

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)
    mutation.mutate({
      transactionAmount: Number(formData.get('transactionAmount')),
      channel: String(formData.get('channel')),
      merchantCategory: String(formData.get('merchantCategory')),
      deviceTrust: Number(formData.get('deviceTrust')),
      locationRisk: Number(formData.get('locationRisk')),
      accountAge: Number(formData.get('accountAge')),
      transactionVelocity: Number(formData.get('transactionVelocity')),
      timeSincePreviousTransaction: Number(formData.get('timeSincePreviousTransaction')),
    })
  }

  const result = mutation.data?.data

  return (
    <div className="page-stack">
      <PageHeader title="Fraud Detection" description="Mock transaction risk form for future fraud model serving." />
      <section className="panel">
        <SectionHeader title="Transaction Inputs" />
        <form
          ref={formRef}
          className="form-grid"
          onSubmit={handleSubmit}
          onReset={(event) => {
            event.preventDefault()
            setConfirmResetOpen(true)
          }}
        >
          <SelectField name="channel" label="Channel" defaultValue="ecommerce" options={channelOptions} />
          <SelectField name="merchantCategory" label="Merchant Category" defaultValue="electronics" options={merchantCategoryOptions} />
          {numberFields.map((field) => (
            <NumberField key={field.name} {...field} />
          ))}
          <div className="form-actions">
            <button type="reset" className="secondary-button">
              Reset
            </button>
            <button type="submit" disabled={mutation.isPending}>
              {mutation.isPending ? 'Evaluating...' : 'Run Fraud Check'}
            </button>
          </div>
        </form>
      </section>
      {mutation.isError ? (
        <ErrorState title="Fraud check failed" message="We could not evaluate this transaction. Please try again." />
      ) : null}
      {result ? (
        <PredictionResultCard
          title="Fraud Result"
          items={[
            { label: 'Fraud Probability', value: <RadialGauge value={result.fraudProbability} label="Fraud risk" size={110} strokeWidth={10} /> },
            { label: 'Decision', value: <StatusBadge label={result.decision} tone={decisionTone[result.decision]} /> },
            { label: 'Decision Threshold', value: result.threshold },
            { label: 'Model Version', value: result.modelVersion },
            {
              label: 'Top Risk Signals',
              value: <TornadoChart data={result.topRiskSignals.map((signal) => ({ label: signal.label, value: signal.impact }))} />,
            },
          ]}
        />
      ) : null}
      <ConfirmationDialog
        open={confirmResetOpen}
        title="Reset the form?"
        description="This clears every field back to its default value and the current fraud check result."
        confirmLabel="Reset"
        tone="danger"
        onConfirm={() => {
          formRef.current?.reset()
          mutation.reset()
          setConfirmResetOpen(false)
        }}
        onCancel={() => setConfirmResetOpen(false)}
      />
    </div>
  )
}
