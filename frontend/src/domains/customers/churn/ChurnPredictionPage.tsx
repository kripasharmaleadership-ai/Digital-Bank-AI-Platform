import { useRef, useState, type FormEvent } from 'react'
import { useMutation } from '@tanstack/react-query'
import { PageHeader } from '../../../components/navigation/PageHeader'
import { SectionHeader } from '../../../components/common/SectionHeader'
import { PredictionResultCard } from '../../../components/common/PredictionResultCard'
import { RiskBadge } from '../../../components/common/RiskBadge'
import { ErrorState } from '../../../components/common/ErrorState'
import { ConfirmationDialog } from '../../../components/common/ConfirmationDialog'
import { NumberField, type NumberFieldSpec } from '../../../components/forms/NumberField'
import { RadialGauge } from '../../../components/charts/RadialGauge'
import { TornadoChart } from '../../../components/charts/TornadoChart'
import { predictChurn } from '../../../services/api/customerApi'
import { useToast } from '../../../app/providers/ToastProvider'

const fields: NumberFieldSpec[] = [
  { name: 'accountTenure', label: 'Account Tenure (months)', defaultValue: 36, min: 0, step: 1 },
  { name: 'averageMonthlyBalance', label: 'Average Monthly Balance ($)', defaultValue: 12500, min: 0 },
  { name: 'numberOfProducts', label: 'Number of Products', defaultValue: 3, min: 0, step: 1 },
  { name: 'monthlyTransactionCount', label: 'Monthly Transaction Count', defaultValue: 42, min: 0, step: 1 },
  { name: 'mobileAppLogins', label: 'Mobile App Logins (last 30 days)', defaultValue: 18, min: 0, step: 1 },
  { name: 'complaintsLast90Days', label: 'Complaints in Last 90 Days', defaultValue: 0, min: 0, step: 1 },
  { name: 'monthsSinceLastTransaction', label: 'Months Since Last Transaction', defaultValue: 1, min: 0, step: 1 },
  { name: 'creditCardUsage', label: 'Credit Card Usage (ratio)', defaultValue: 0.34, min: 0, max: 1, step: 0.01 },
]

export function ChurnPredictionPage() {
  const { showToast } = useToast()
  const formRef = useRef<HTMLFormElement>(null)
  const [confirmResetOpen, setConfirmResetOpen] = useState(false)
  const mutation = useMutation({
    mutationFn: predictChurn,
    onSuccess: () => showToast('success', 'Churn prediction generated'),
    onError: () => showToast('error', 'Could not generate a churn prediction'),
  })

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)
    mutation.mutate({
      accountTenure: Number(formData.get('accountTenure')),
      averageMonthlyBalance: Number(formData.get('averageMonthlyBalance')),
      numberOfProducts: Number(formData.get('numberOfProducts')),
      monthlyTransactionCount: Number(formData.get('monthlyTransactionCount')),
      mobileAppLogins: Number(formData.get('mobileAppLogins')),
      complaintsLast90Days: Number(formData.get('complaintsLast90Days')),
      monthsSinceLastTransaction: Number(formData.get('monthsSinceLastTransaction')),
      creditCardUsage: Number(formData.get('creditCardUsage')),
    })
  }

  const result = mutation.data?.data

  return (
    <div className="page-stack">
      <PageHeader title="Churn Prediction" description="Mock prediction form for future retention model integration." />
      <section className="panel">
        <SectionHeader title="Prediction Inputs" description="All values are synthetic and used only for the learning scaffold." />
        <form
          ref={formRef}
          className="form-grid"
          onSubmit={handleSubmit}
          onReset={(event) => {
            event.preventDefault()
            setConfirmResetOpen(true)
          }}
        >
          {fields.map((field) => (
            <NumberField key={field.name} {...field} />
          ))}
          <div className="form-actions">
            <button type="reset" className="secondary-button">
              Reset
            </button>
            <button type="submit" disabled={mutation.isPending}>
              {mutation.isPending ? 'Predicting...' : 'Predict Churn'}
            </button>
          </div>
        </form>
      </section>
      {mutation.isError ? (
        <ErrorState title="Prediction failed" message="We could not generate a churn prediction. Please try again." />
      ) : null}
      {result ? (
        <PredictionResultCard
          title="Churn Result"
          items={[
            { label: 'Churn Probability', value: <RadialGauge value={result.probability} label="Probability" size={110} strokeWidth={10} /> },
            { label: 'Risk Category', value: <RiskBadge level={result.riskCategory} /> },
            { label: 'Recommendation', value: result.recommendation },
            { label: 'Model Version', value: result.modelVersion },
            {
              label: 'Top Drivers',
              value: <TornadoChart data={result.topDrivers.map((driver) => ({ label: driver.label, value: driver.impact }))} />,
            },
          ]}
        />
      ) : null}
      <ConfirmationDialog
        open={confirmResetOpen}
        title="Reset the form?"
        description="This clears every field back to its default value and the current prediction result."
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
