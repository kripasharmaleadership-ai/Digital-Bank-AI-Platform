import { useQuery } from '@tanstack/react-query'
import { PageHeader } from '../../../components/navigation/PageHeader'
import { SectionHeader } from '../../../components/common/SectionHeader'
import { StatusBadge } from '../../../components/common/StatusBadge'
import { LoadingState } from '../../../components/common/LoadingState'
import { ErrorState } from '../../../components/common/ErrorState'
import { CapabilityGate } from '../../../components/common/CapabilityGate'
import { bookCapabilities } from '../../../config/bookCapabilities'
import { toneForStatusWord } from '../../../utils/statusTone'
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
              <div>
                <SectionHeader title="Feature Drift" />
                <StatusBadge label={drift.featureDrift} tone={toneForStatusWord(drift.featureDrift)} />
              </div>
              <div>
                <SectionHeader title="Prediction Drift" />
                <StatusBadge label={drift.predictionDrift} tone={toneForStatusWord(drift.predictionDrift)} />
              </div>
              <div>
                <SectionHeader title="Data Quality Changes" />
                <StatusBadge label={drift.dataQualityChanges} tone={toneForStatusWord(drift.dataQualityChanges)} />
              </div>
              <div>
                <SectionHeader title="Drift Severity" />
                <StatusBadge label={drift.driftSeverity} tone={toneForStatusWord(drift.driftSeverity)} />
              </div>
            </section>
            <section className="panel">
              <SectionHeader title="Last Checked" />
              <p>{drift.lastChecked}</p>
            </section>
          </>
        ) : null}
      </CapabilityGate>
    </div>
  )
}
