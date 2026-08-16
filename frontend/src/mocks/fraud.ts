import type { FraudPredictionResult } from '../types/banking'

export const fraudDetectionMock: FraudPredictionResult = {
  fraudProbability: 0.12,
  decision: 'ALLOW',
  threshold: 0.62,
  modelVersion: 'placeholder-fraud-v1',
  topRiskSignals: [
    { label: 'Known device', impact: -0.12 },
    { label: 'Low velocity', impact: -0.07 },
    { label: 'Account age above threshold', impact: -0.05 },
  ],
}

export const thresholdMock = {
  currentThreshold: 0.62,
  precision: 0.91,
  recall: 0.74,
  falsePositiveRate: 0.04,
  estimatedFraudCaptured: 0.86,
  estimatedLegitimateBlocked: 0.02,
}

export const fraudEvaluationMock = {
  summary: {
    accuracy: 0.94,
    precision: 0.91,
    recall: 0.74,
    f1: 0.81,
    rocAuc: 0.96,
    prAuc: 0.89,
    businessCost: '$12,400',
  },
  comparisonRows: [
    { model: 'digital-bank-fraud-v1', version: '1.0.0', precision: 0.91, recall: 0.74, prAuc: 0.89, businessCost: '$12,400', status: 'Production' },
    { model: 'digital-bank-fraud-v0', version: '0.9.0', precision: 0.88, recall: 0.71, prAuc: 0.85, businessCost: '$14,200', status: 'Archived' },
  ],
  // Illustrative counts consistent with the precision/recall above (740/(740+68)=0.92, 740/(740+260)=0.74)
  confusionMatrix: {
    truePositive: 740,
    falsePositive: 68,
    falseNegative: 260,
    trueNegative: 8932,
  },
}

export const fraudDebugMock = {
  alerts: [
    'Fraud recall dropped from 0.91 to 0.74',
    'Prediction latency increased above p95 target',
    'Feature drift detected for merchant_category',
  ],
  incidents: [
    '2026-08-08: Spike in card-not-present reviews',
    '2026-08-07: Temporary API timeout on fraud endpoint',
  ],
}
