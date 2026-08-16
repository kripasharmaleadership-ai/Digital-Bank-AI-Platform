import { PageHeader } from '../../../components/navigation/PageHeader'
import { SectionHeader } from '../../../components/common/SectionHeader'

const auditEvents = [
  { timestamp: '2026-08-09 14:02', event: 'Model registry update recorded', actor: 'ml-platform' },
  { timestamp: '2026-08-09 09:45', event: 'Threshold configuration reviewed', actor: 'fraud-ml' },
  { timestamp: '2026-08-08 21:10', event: 'Prediction endpoint access logged', actor: 'api-gateway' },
]

export function AuditPage() {
  return (
    <div className="page-stack">
      <PageHeader title="Audit" description="Placeholder audit trail and governance surface." />
      <section className="panel">
        <SectionHeader title="Recent Audit Events" />
        <ul className="incident-timeline">
          {auditEvents.map((item) => (
            <li key={item.timestamp + item.event} className="incident-timeline-item">
              <span className="audit-event-text">{item.event}</span>
              <span className="audit-event-meta">
                {item.timestamp} &middot; {item.actor}
              </span>
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}
