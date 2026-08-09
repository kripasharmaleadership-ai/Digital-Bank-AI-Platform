import { fraudDebugMock, fraudDetectionMock, fraudEvaluationMock, thresholdMock } from '../../mocks/fraud'

export type FraudDetectionRequest = {
  transactionAmount: number
  channel: string
  merchantCategory: string
  deviceTrust: number
  locationRisk: number
  accountAge: number
  transactionVelocity: number
  timeSincePreviousTransaction: number
}

export function predictFraud(_payload: FraudDetectionRequest) {
  void _payload
  return Promise.resolve({ data: fraudDetectionMock })
}

export function getFraudMetrics() {
  return Promise.resolve({ data: thresholdMock })
}

export function getEvaluation() {
  return Promise.resolve({ data: fraudEvaluationMock })
}

export function getDebugging() {
  return Promise.resolve({ data: fraudDebugMock })
}
