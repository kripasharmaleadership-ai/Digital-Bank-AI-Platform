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

export type WeightedFactor = {
  label: string
  // Signed contribution to the predicted risk: negative reduces risk (favorable),
  // positive increases it (unfavorable). Magnitude drives the TornadoChart bar length.
  impact: number
}

export type ChurnPredictionResult = {
  probability: number
  riskCategory: 'LOW' | 'MEDIUM' | 'HIGH'
  recommendation: string
  modelVersion: string
  topDrivers: WeightedFactor[]
}

export type CreditRiskResult = {
  defaultProbability: number
  riskLevel: 'LOW' | 'MEDIUM' | 'HIGH'
  recommendation: string
  modelVersion: string
  topRiskFactors: WeightedFactor[]
}

export type FraudPredictionResult = {
  fraudProbability: number
  decision: 'ALLOW' | 'REVIEW' | 'BLOCK'
  threshold: number
  modelVersion: string
  topRiskSignals: WeightedFactor[]
}

export type MetricCardDatum = {
  label: string
  value: string
  hint: string
}
