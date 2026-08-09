import { FormEvent } from 'react'
import { useMutation } from '@tanstack/react-query'
import { PageHeader } from '../../../components/navigation/PageHeader'
import { SectionHeader } from '../../../components/common/SectionHeader'
import { PredictionResultCard } from '../../../components/common/PredictionResultCard'
import { RiskBadge } from '../../../components/common/RiskBadge'
import { ErrorState } from '../../../components/common/ErrorState'
import { NumberField, type NumberFieldSpec } from '../../../components/forms/NumberField'
import { predictCreditRisk } from '../../../services/api/creditApi'

const fields: NumberFieldSpec[] = [
  { name: 'annualIncome', label: 'Annual Income ($)', defaultValue: 98000, min: 0 },
  { name: 'employmentLength', label: 'Employment Length (years)', defaultValue: 6, min: 0, step: 1 },
  { name: 'creditUtilization', label: 'Credit Utilization (ratio)', defaultValue: 0.26, min: 0, max: 1, step: 0.01 },
  { name: 'existingLoans', label: 'Existing Loans', defaultValue: 2, min: 0, step: 1 },
  { name: 'missedPayments', label: 'Missed Payments (last 12 months)', defaultValue: 0, min: 0, step: 1 },
  { name: 'creditHistoryLength', label: 'Credit History Length (years)', defaultValue: 8, min: 0, step: 1 },
  { name: 'monthlyObligations', label: 'Monthly Obligations ($)', defaultValue: 1800, min: 0 },
  { name: 'accountTenure', label: 'Account Tenure (months)', defaultValue: 42, min: 0, step: 1 },
]

export function CreditRiskPage() {
  const mutation = useMutation({ mutationFn: predictCreditRisk })

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)
    mutation.mutate({
      annualIncome: Number(formData.get('annualIncome')),
      employmentLength: Number(formData.get('employmentLength')),
      creditUtilization: Number(formData.get('creditUtilization')),
      existingLoans: Number(formData.get('existingLoans')),
      missedPayments: Number(formData.get('missedPayments')),
      creditHistoryLength: Number(formData.get('creditHistoryLength')),
      monthlyObligations: Number(formData.get('monthlyObligations')),
      accountTenure: Number(formData.get('accountTenure')),
    })
  }

  const result = mutation.data?.data

  return (
    <div className="page-stack">
      <PageHeader title="Credit Risk Prediction" description="Professional underwriting form with deterministic mock output." />
      <section className="panel">
        <SectionHeader title="Assessment Inputs" />
        <form className="form-grid" onSubmit={handleSubmit} onReset={() => mutation.reset()}>
          {fields.map((field) => (
            <NumberField key={field.name} {...field} />
          ))}
          <div className="form-actions">
            <button type="reset" className="secondary-button">Reset</button>
            <button type="submit" disabled={mutation.isPending}>
              {mutation.isPending ? 'Assessing...' : 'Run Risk Assessment'}
            </button>
          </div>
        </form>
      </section>
      {mutation.isError ? (
        <ErrorState title="Assessment failed" message="We could not complete the credit risk assessment. Please try again." />
      ) : null}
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
