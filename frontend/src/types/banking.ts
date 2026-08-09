export type CustomerProfile = {
  customerId: string
  fullName: string
  segment: string
  engagementLevel: string
  accountRelationships: string[]
  productHoldings: string[]
  transactionSummary: {
    monthlySpend: number
    monthlyIncome: number
    transactionCount: number
  }
  digitalEngagement: {
    appLogins: number
    webLogins: number
    supportTickets: number
  }
  serviceInteractions: string[]
  riskIndicators: string[]
}

export type ChurnPredictionResult = {
  probability: number
  riskCategory: 'LOW' | 'MEDIUM' | 'HIGH'
  recommendation: string
  modelVersion: string
  topDrivers: string[]
}

export type CreditRiskResult = {
  defaultProbability: number
  riskLevel: 'LOW' | 'MEDIUM' | 'HIGH'
  recommendation: string
  modelVersion: string
  topRiskFactors: string[]
}

export type FraudPredictionResult = {
  fraudProbability: number
  decision: 'ALLOW' | 'REVIEW' | 'BLOCK'
  threshold: number
  modelVersion: string
  topRiskSignals: string[]
}

export type MetricCardDatum = {
  label: string
  value: string
  hint: string
}
