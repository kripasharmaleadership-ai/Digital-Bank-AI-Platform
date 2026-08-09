import { PageHeader } from '../../../components/navigation/PageHeader'
import { SectionHeader } from '../../../components/common/SectionHeader'
import { DataTable } from '../../../components/common/DataTable'
import { customerProfileMock } from '../../../mocks/customers'

export function Customer360Page() {
  return (
    <div className="page-stack">
      <PageHeader
        title="Customer 360"
        description="Synthetic customer profile, product holdings, and relationship context for future API integration."
      />
      <section className="panel two-column-grid">
        <div>
          <SectionHeader title="Customer Profile" />
          <p>{customerProfileMock.fullName}</p>
          <p>Segment: {customerProfileMock.segment}</p>
          <p>Engagement: {customerProfileMock.engagementLevel}</p>
        </div>
        <div>
          <SectionHeader title="Account Relationships" />
          <ul>{customerProfileMock.accountRelationships.map((item) => <li key={item}>{item}</li>)}</ul>
        </div>
      </section>
      <section className="panel two-column-grid">
        <div>
          <SectionHeader title="Product Holdings" />
          <ul>{customerProfileMock.productHoldings.map((item) => <li key={item}>{item}</li>)}</ul>
        </div>
        <div>
          <SectionHeader title="Risk Indicators" />
          <ul>{customerProfileMock.riskIndicators.map((item) => <li key={item}>{item}</li>)}</ul>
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
            { label: 'Monthly Spend', value: customerProfileMock.transactionSummary.monthlySpend },
            { label: 'Monthly Income', value: customerProfileMock.transactionSummary.monthlyIncome },
            { label: 'Transaction Count', value: customerProfileMock.transactionSummary.transactionCount },
          ]}
        />
      </section>
      <section className="panel two-column-grid">
        <div>
          <SectionHeader title="Digital Engagement" />
          <p>App logins: {customerProfileMock.digitalEngagement.appLogins}</p>
          <p>Web logins: {customerProfileMock.digitalEngagement.webLogins}</p>
          <p>Support tickets: {customerProfileMock.digitalEngagement.supportTickets}</p>
        </div>
        <div>
          <SectionHeader title="Service Interactions" />
          <ul>{customerProfileMock.serviceInteractions.map((item) => <li key={item}>{item}</li>)}</ul>
        </div>
      </section>
    </div>
  )
}
