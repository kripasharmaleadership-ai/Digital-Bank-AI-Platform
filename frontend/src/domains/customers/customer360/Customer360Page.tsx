import { useQuery } from '@tanstack/react-query'
import { PageHeader } from '../../../components/navigation/PageHeader'
import { SectionHeader } from '../../../components/common/SectionHeader'
import { DataTable } from '../../../components/common/DataTable'
import { LoadingState } from '../../../components/common/LoadingState'
import { ErrorState } from '../../../components/common/ErrorState'
import { CapabilityGate } from '../../../components/common/CapabilityGate'
import { bookCapabilities } from '../../../config/bookCapabilities'
import { getCustomerProfile } from '../../../services/api/customerApi'

export function Customer360Page() {
  const { data, isPending, isError } = useQuery({
    queryKey: ['customers', 'CUST-1024'],
    queryFn: () => getCustomerProfile('CUST-1024'),
  })
  const profile = data?.data

  return (
    <div className="page-stack">
      <PageHeader
        title="Customer 360"
        description="Synthetic customer profile, product holdings, and relationship context for future API integration."
      />
      <CapabilityGate capability={bookCapabilities.customer360}>
        {isPending ? <LoadingState label="Loading customer profile" /> : null}
        {isError ? <ErrorState title="Customer unavailable" message="We could not load this customer profile. Please try again." /> : null}
        {profile ? (
          <>
            <section className="panel two-column-grid">
              <div>
                <SectionHeader title="Customer Profile" />
                <p>{profile.fullName}</p>
                <p>Segment: {profile.segment}</p>
                <p>Engagement: {profile.engagementLevel}</p>
              </div>
              <div>
                <SectionHeader title="Account Relationships" />
                <ul>{profile.accountRelationships.map((item) => <li key={item}>{item}</li>)}</ul>
              </div>
            </section>
            <section className="panel two-column-grid">
              <div>
                <SectionHeader title="Product Holdings" />
                <ul>{profile.productHoldings.map((item) => <li key={item}>{item}</li>)}</ul>
              </div>
              <div>
                <SectionHeader title="Risk Indicators" />
                <ul>{profile.riskIndicators.map((item) => <li key={item}>{item}</li>)}</ul>
              </div>
            </section>
            <section className="panel">
              <SectionHeader title="Transaction Summary" />
              <DataTable
                columns={[
                  { header: 'Metric', render: (row) => row.label },
                  { header: 'Value', render: (row) => row.value },
                ]}
                rows={[
                  { label: 'Monthly Spend', value: profile.transactionSummary.monthlySpend },
                  { label: 'Monthly Income', value: profile.transactionSummary.monthlyIncome },
                  { label: 'Transaction Count', value: profile.transactionSummary.transactionCount },
                ]}
              />
            </section>
            <section className="panel two-column-grid">
              <div>
                <SectionHeader title="Digital Engagement" />
                <p>App logins: {profile.digitalEngagement.appLogins}</p>
                <p>Web logins: {profile.digitalEngagement.webLogins}</p>
                <p>Support tickets: {profile.digitalEngagement.supportTickets}</p>
              </div>
              <div>
                <SectionHeader title="Service Interactions" />
                <ul>{profile.serviceInteractions.map((item) => <li key={item}>{item}</li>)}</ul>
              </div>
            </section>
          </>
        ) : null}
      </CapabilityGate>
    </div>
  )
}
