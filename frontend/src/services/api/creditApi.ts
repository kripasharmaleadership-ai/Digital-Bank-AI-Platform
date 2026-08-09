import { creditRiskMock, explainabilityMock, riskScoreBreakdownMock } from '../../mocks/credit'

export type CreditRiskRequest = {
  annualIncome: number
  employmentLength: number
  creditUtilization: number
  existingLoans: number
  missedPayments: number
  creditHistoryLength: number
  monthlyObligations: number
  accountTenure: number
}

export function predictCreditRisk(_payload: CreditRiskRequest) {
  void _payload
  return Promise.resolve({ data: creditRiskMock })
}

export function getRiskScore() {
  return Promise.resolve({ data: riskScoreBreakdownMock })
}

export function getExplainability() {
  return Promise.resolve({ data: explainabilityMock })
}
