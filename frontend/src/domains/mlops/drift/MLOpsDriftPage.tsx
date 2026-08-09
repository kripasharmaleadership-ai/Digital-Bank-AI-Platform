import { PageHeader } from '../../../components/navigation/PageHeader'
import { SectionHeader } from '../../../components/common/SectionHeader'
import { driftMock } from '../../../mocks/mlops'

export function MLOpsDriftPage() {
  return (
    <div className="page-stack">
      <PageHeader title="Drift" description="Feature and prediction drift placeholders for future monitoring chapters." />
      <section className="panel two-column-grid">
        <div><SectionHeader title="Feature Drift" /><p>{driftMock.featureDrift}</p></div>
        <div><SectionHeader title="Prediction Drift" /><p>{driftMock.predictionDrift}</p></div>
        <div><SectionHeader title="Data Quality Changes" /><p>{driftMock.dataQualityChanges}</p></div>
        <div><SectionHeader title="Drift Severity" /><p>{driftMock.driftSeverity}</p></div>
      </section>
      <section className="panel"><SectionHeader title="Last Checked" /><p>{driftMock.lastChecked}</p></section>
    </div>
  )
}
