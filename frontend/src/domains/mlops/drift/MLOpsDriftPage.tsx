import { useQuery } from '@tanstack/react-query'
import { PageHeader } from '../../../components/navigation/PageHeader'
import { SectionHeader } from '../../../components/common/SectionHeader'
import { LoadingState } from '../../../components/common/LoadingState'
import { ErrorState } from '../../../components/common/ErrorState'
import { CapabilityGate } from '../../../components/common/CapabilityGate'
import { bookCapabilities } from '../../../config/bookCapabilities'
import { getDrift } from '../../../services/api/mlopsApi'

export function MLOpsDriftPage() {
  const { data, isPending, isError } = useQuery({ queryKey: ['mlops', 'drift'], queryFn: getDrift })
  const drift = data?.data

  return (
    <div className="page-stack">
      <PageHeader title="Drift" description="Feature and prediction drift placeholders for future monitoring chapters." />
      <CapabilityGate capability={bookCapabilities.drift}>
        {isPending ? <LoadingState label="Loading drift status" /> : null}
        {isError ? <ErrorState title="Drift status unavailable" message="We could not load drift status. Please try again." /> : null}
        {drift ? (
          <>
            <section className="panel two-column-grid">
              <div><SectionHeader title="Feature Drift" /><p>{drift.featureDrift}</p></div>
              <div><SectionHeader title="Prediction Drift" /><p>{drift.predictionDrift}</p></div>
              <div><SectionHeader title="Data Quality Changes" /><p>{drift.dataQualityChanges}</p></div>
              <div><SectionHeader title="Drift Severity" /><p>{drift.driftSeverity}</p></div>
            </section>
            <section className="panel"><SectionHeader title="Last Checked" /><p>{drift.lastChecked}</p></section>
          </>
        ) : null}
      </CapabilityGate>
    </div>
  )
}
