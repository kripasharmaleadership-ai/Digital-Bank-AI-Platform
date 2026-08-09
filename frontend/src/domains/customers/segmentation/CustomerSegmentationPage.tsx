import { useQuery } from '@tanstack/react-query'
import { PageHeader } from '../../../components/navigation/PageHeader'
import { SectionHeader } from '../../../components/common/SectionHeader'
import { EmptyState } from '../../../components/common/EmptyState'
import { LoadingState } from '../../../components/common/LoadingState'
import { ErrorState } from '../../../components/common/ErrorState'
import { CapabilityGate } from '../../../components/common/CapabilityGate'
import { bookCapabilities } from '../../../config/bookCapabilities'
import { customerSegmentOptions } from '../../../mocks/customers'
import { getSegmentation } from '../../../services/api/customerApi'

export function CustomerSegmentationPage() {
  const { data, isPending, isError } = useQuery({ queryKey: ['customers', 'segmentation'], queryFn: getSegmentation })
  const segment = data?.data

  return (
    <div className="page-stack">
      <PageHeader title="Customer Segmentation" description="Synthetic segment view with book-friendly mock personas." />
      <CapabilityGate capability={bookCapabilities.segmentation}>
        {isPending ? <LoadingState label="Loading segment" /> : null}
        {isError ? <ErrorState title="Segmentation unavailable" message="We could not load the customer segment. Please try again." /> : null}
        {segment ? (
          <>
            <section className="panel">
              <SectionHeader title="Assigned Segment" />
              <h3>{segment.assignedSegment}</h3>
              <p>{segment.description}</p>
            </section>
            <section className="panel two-column-grid">
              <div>
                <SectionHeader title="Customer Characteristics" />
                <ul>{segment.characteristics.map((item) => <li key={item}>{item}</li>)}</ul>
                <p>Engagement Level: {segment.engagementLevel}</p>
                <p>Product Usage: {segment.productUsage}</p>
              </div>
              <div>
                <SectionHeader title="Suggested Business Action" />
                <EmptyState title="Retention and cross-sell" message={segment.suggestedAction} />
              </div>
            </section>
            <section className="panel">
              <SectionHeader title="Potential Segments" />
              <ul className="pill-list">{customerSegmentOptions.map((option) => <li key={option}>{option}</li>)}</ul>
            </section>
          </>
        ) : null}
      </CapabilityGate>
    </div>
  )
}
