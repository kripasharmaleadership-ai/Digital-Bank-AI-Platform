import { useQuery } from '@tanstack/react-query'
import { PageHeader } from '../../../components/navigation/PageHeader'
import { SectionHeader } from '../../../components/common/SectionHeader'
import { AlertBanner } from '../../../components/common/AlertBanner'
import { LoadingState } from '../../../components/common/LoadingState'
import { ErrorState } from '../../../components/common/ErrorState'
import { CapabilityGate } from '../../../components/common/CapabilityGate'
import { AlertTriangleIcon } from '../../../components/icons/AlertTriangleIcon'
import { bookCapabilities } from '../../../config/bookCapabilities'
import { getDebugging } from '../../../services/api/fraudApi'

export function FraudDebuggingPage() {
  const { data, isPending, isError } = useQuery({ queryKey: ['fraud', 'debugging'], queryFn: getDebugging })
  const debugInfo = data?.data

  return (
    <div className="page-stack">
      <PageHeader title="Production Debugging" description="Operational incident and alert view for future diagnostics work." />
      <CapabilityGate capability={bookCapabilities.debugging}>
        {isPending ? <LoadingState label="Loading production diagnostics" /> : null}
        {isError ? <ErrorState title="Diagnostics unavailable" message="We could not load production debugging data. Please try again." /> : null}
        {debugInfo ? (
          <>
            <AlertBanner title="Recent Model Alert" message={debugInfo.alerts[0]} tone="warning" />
            <section className="panel two-column-grid">
              <div>
                <SectionHeader title="Recent Model Alerts" />
                <ul className="alert-list">
                  {debugInfo.alerts.map((item) => (
                    <li key={item} className="alert-list-item tone-warning">
                      <AlertTriangleIcon size={15} />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <SectionHeader title="Recent Production Incidents" />
                <ul className="incident-timeline">
                  {debugInfo.incidents.map((item) => (
                    <li key={item} className="incident-timeline-item">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </section>
            <section className="panel two-column-grid">
              <div>
                <SectionHeader title="Data Quality Alerts" />
                <p>Merchant category completeness below threshold.</p>
              </div>
              <div>
                <SectionHeader title="Feature Drift" />
                <p>Moderate drift observed in location_risk and merchant_category.</p>
              </div>
              <div>
                <SectionHeader title="Prediction Drift" />
                <p>Prediction distribution stable with no major shift.</p>
              </div>
              <div>
                <SectionHeader title="API Errors" />
                <p>Minor timeout burst resolved by retry policy.</p>
              </div>
            </section>
          </>
        ) : null}
      </CapabilityGate>
    </div>
  )
}
