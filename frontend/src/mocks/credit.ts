import type { CreditRiskResult } from '../types/banking'

export const creditRiskMock: CreditRiskResult = {
  defaultProbability: 0.18,
  riskLevel: 'LOW',
  recommendation: 'Proceed with standard review.',
  modelVersion: 'placeholder-credit-risk-v1',
  topRiskFactors: ['Strong income stability', 'Low credit utilization', 'No missed payments'],
}

export const riskScoreBreakdownMock = {
  compositeScore: 82,
  creditRisk: 18,
  behavioralRisk: 23,
  paymentRisk: 17,
  accountStability: 24,
}

export const explainabilityMock = {
  prediction: 'Approved with standard terms',
  topPositiveFactors: ['Long employment history', 'Stable account tenure'],
  topNegativeFactors: ['Recent loan inquiry'],
  featureContributions: [
    { feature: 'Credit utilization', contribution: '-0.18' },
    { feature: 'Employment length', contribution: '+0.22' },
    { feature: 'Missed payments', contribution: '-0.11' },
  ],
  modelVersion: 'placeholder-credit-risk-v1',
  explanationTimestamp: '2026-08-09T10:30:00Z',
}
