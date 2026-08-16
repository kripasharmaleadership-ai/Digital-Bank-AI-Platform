import { useQuery } from '@tanstack/react-query'
import { PageHeader } from '../../../components/navigation/PageHeader'
import { SectionHeader } from '../../../components/common/SectionHeader'
import { MetricCard } from '../../../components/common/MetricCard'
import { StatusBadge } from '../../../components/common/StatusBadge'
import { LoadingState } from '../../../components/common/LoadingState'
import { ErrorState } from '../../../components/common/ErrorState'
import { CapabilityGate } from '../../../components/common/CapabilityGate'
import { bookCapabilities } from '../../../config/bookCapabilities'
import { getCustomerProfile } from '../../../services/api/customerApi'

function initials(name: string): string {
  return name
    .split(' ')
    .map((part) => part[0])
    .filter(Boolean)
    .slice(0, 2)
    .join('')
    .toUpperCase()
}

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
            <section className="panel customer-identity">
              <div className="customer-avatar">{initials(profile.fullName)}</div>
              <div>
                <h3>{profile.fullName}</h3>
                <p>{profile.customerId}</p>
              </div>
              <div className="customer-identity-tags">
                <StatusBadge label={profile.segment} tone="info" />
                <StatusBadge label={`${profile.engagementLevel} engagement`} tone="success" />
              </div>
            </section>

            <section className="metrics-grid">
              <MetricCard label="Monthly Spend" value={`$${profile.transactionSummary.monthlySpend.toLocaleString()}`} hint="Last 30 days" />
              <MetricCard label="Monthly Income" value={`$${profile.transactionSummary.monthlyIncome.toLocaleString()}`} hint="Last 30 days" />
              <MetricCard label="Transactions" value={profile.transactionSummary.transactionCount.toString()} hint="Last 30 days" />
            </section>

            <section className="panel two-column-grid">
              <div>
                <SectionHeader title="Account Relationships" />
                <ul className="pill-list">
                  {profile.accountRelationships.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
              <div>
                <SectionHeader title="Product Holdings" />
                <ul className="pill-list">
                  {profile.productHoldings.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </section>

            <section className="panel two-column-grid">
              <div>
                <SectionHeader title="Digital Engagement" />
                <div className="stats-grid">
                  <MetricCard label="App Logins" value={profile.digitalEngagement.appLogins.toString()} hint="Last 30 days" />
                  <MetricCard label="Web Logins" value={profile.digitalEngagement.webLogins.toString()} hint="Last 30 days" />
                </div>
                <p>Support tickets: {profile.digitalEngagement.supportTickets}</p>
              </div>
              <div>
                <SectionHeader title="Service Interactions" />
                <ul className="pill-list">
                  {profile.serviceInteractions.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </section>

            <section className="panel">
              <SectionHeader title="Risk Indicators" />
              <ul className="pill-list">
                {profile.riskIndicators.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </section>
          </>
        ) : null}
      </CapabilityGate>
    </div>
  )
}
