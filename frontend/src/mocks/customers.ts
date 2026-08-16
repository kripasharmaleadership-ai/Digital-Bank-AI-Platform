import type { ChurnPredictionResult, CustomerProfile } from '../types/banking'

export const customerProfileMock: CustomerProfile = {
  customerId: 'CUST-1024',
  fullName: 'Synthetic Customer 1024',
  segment: 'Digital-First Professionals',
  engagementLevel: 'High',
  accountRelationships: ['Checking Account', 'Savings Account', 'Travel Credit Card'],
  productHoldings: ['Debit Card', 'Mobile Banking', 'Wealth Insights'],
  transactionSummary: {
    monthlySpend: 4820,
    monthlyIncome: 11800,
    transactionCount: 68,
  },
  digitalEngagement: {
    appLogins: 42,
    webLogins: 8,
    supportTickets: 1,
  },
  serviceInteractions: ['Branch visit in last 30 days', 'One card replacement request'],
  riskIndicators: ['Moderate cash-flow volatility', 'Low complaint volume'],
}

export const churnPredictionMock: ChurnPredictionResult = {
  probability: 0.27,
  riskCategory: 'LOW',
  recommendation: 'Maintain engagement and monitor product depth.',
  modelVersion: 'placeholder-churn-v1',
  topDrivers: [
    { label: 'Stable app usage', impact: -0.14 },
    { label: 'Multiple products', impact: -0.09 },
    { label: 'Low complaint count', impact: -0.05 },
  ],
}

export const customerSegmentOptions = [
  'Digital-First Professionals',
  'High-Value Investors',
  'Credit-Dependent Customers',
  'Traditional Banking Customers',
  'Dormant Customers',
]

export const customerSegmentMock = {
  assignedSegment: 'Digital-First Professionals',
  description: 'High engagement, multiple products, and strong mobile banking adoption.',
  characteristics: ['Age band: 30-45', 'Product depth: High', 'Digital usage: Strong'],
  engagementLevel: 'High',
  productUsage: 'Checking, Savings, Mobile Banking, Wealth Insights',
  suggestedAction: 'Introduce premium offers and monitor product expansion opportunities.',
}
