import { PageHeader } from '../../../components/navigation/PageHeader'
import { SectionHeader } from '../../../components/common/SectionHeader'
import { AlertBanner } from '../../../components/common/AlertBanner'
import { fraudDebugMock } from '../../../mocks/fraud'

export function FraudDebuggingPage() {
  return (
    <div className="page-stack">
      <PageHeader title="Production Debugging" description="Operational incident and alert view for future diagnostics work." />
      <AlertBanner title="Recent Model Alert" message={fraudDebugMock.alerts[0]} tone="warning" />
      <section className="panel two-column-grid">
        <div>
          <SectionHeader title="Recent Model Alerts" />
          <ul>{fraudDebugMock.alerts.map((item) => <li key={item}>{item}</li>)}</ul>
        </div>
        <div>
          <SectionHeader title="Recent Production Incidents" />
          <ul>{fraudDebugMock.incidents.map((item) => <li key={item}>{item}</li>)}</ul>
        </div>
      </section>
      <section className="panel two-column-grid">
        <div><SectionHeader title="Data Quality Alerts" /><p>Merchant category completeness below threshold.</p></div>
        <div><SectionHeader title="Feature Drift" /><p>Moderate drift observed in location_risk and merchant_category.</p></div>
        <div><SectionHeader title="Prediction Drift" /><p>Prediction distribution stable with no major shift.</p></div>
        <div><SectionHeader title="API Errors" /><p>Minor timeout burst resolved by retry policy.</p></div>
      </section>
    </div>
  )
}
