import { PageHeader } from '../../../components/navigation/PageHeader'
import { SectionHeader } from '../../../components/common/SectionHeader'

export function AuditPage() {
  return (
    <div className="page-stack">
      <PageHeader title="Audit" description="Placeholder audit trail and governance surface." />
      <section className="panel">
        <SectionHeader title="Recent Audit Events" />
        <ul>
          <li>Model registry update recorded</li>
          <li>Threshold configuration reviewed</li>
          <li>Prediction endpoint access logged</li>
        </ul>
      </section>
    </div>
  )
}
