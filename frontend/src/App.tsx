import { Navigate, Route, Routes } from 'react-router-dom'
import { Navigation } from './components/Navigation'
import { PageHeader } from './components/PageHeader'
import { OverviewPage } from './features/dashboard/OverviewPage'
import { CustomerIntelligencePage } from './features/customer_intelligence/CustomerIntelligencePage'
import { CreditIntelligencePage } from './features/credit_intelligence/CreditIntelligencePage'
import { FraudIntelligencePage } from './features/fraud_intelligence/FraudIntelligencePage'
import { MlOperationsPage } from './features/ml_operations/MlOperationsPage'

export function AppShell() {
  return (
    <div className="app-shell">
      <Navigation />
      <main className="app-main">
        <PageHeader
          title="Digital Bank AI Platform"
          description="An enterprise ML platform scaffold for banking use cases, ready to grow chapter by chapter."
        />
        <Routes>
          <Route path="/" element={<OverviewPage />} />
          <Route path="/customer-intelligence" element={<CustomerIntelligencePage />} />
          <Route path="/credit-intelligence" element={<CreditIntelligencePage />} />
          <Route path="/fraud-intelligence" element={<FraudIntelligencePage />} />
          <Route path="/ml-operations" element={<MlOperationsPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
    </div>
  )
}

export default function App() {
  return <AppShell />
}
