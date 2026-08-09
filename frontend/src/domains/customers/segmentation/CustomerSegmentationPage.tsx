import { PageHeader } from '../../../components/navigation/PageHeader'
import { SectionHeader } from '../../../components/common/SectionHeader'
import { EmptyState } from '../../../components/common/EmptyState'
import { customerSegmentOptions } from '../../../mocks/customers'

export function CustomerSegmentationPage() {
  return (
    <div className="page-stack">
      <PageHeader title="Customer Segmentation" description="Synthetic segment view with book-friendly mock personas." />
      <section className="panel">
        <SectionHeader title="Assigned Segment" />
        <h3>Digital-First Professionals</h3>
        <p>High engagement, multiple products, and strong mobile banking adoption.</p>
      </section>
      <section className="panel two-column-grid">
        <div>
          <SectionHeader title="Customer Characteristics" />
          <ul>
            <li>Age band: 30-45</li>
            <li>Product depth: High</li>
            <li>Digital usage: Strong</li>
          </ul>
        </div>
        <div>
          <SectionHeader title="Suggested Business Action" />
          <EmptyState title="Retention and cross-sell" message="Introduce premium offers and monitor product expansion opportunities." />
        </div>
      </section>
      <section className="panel">
        <SectionHeader title="Potential Segments" />
        <ul className="pill-list">{customerSegmentOptions.map((segment) => <li key={segment}>{segment}</li>)}</ul>
      </section>
    </div>
  )
}
