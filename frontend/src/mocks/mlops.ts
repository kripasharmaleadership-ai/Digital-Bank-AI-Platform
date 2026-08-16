export const mlModelsMock = [
  { modelName: 'digital-bank-churn', domain: 'Customer Intelligence', version: '1.2.0', stage: 'Staging', primaryMetric: 'AUC 0.84', lastUpdated: '2026-08-09', healthStatus: 'Healthy' },
  { modelName: 'digital-bank-segmentation', domain: 'Customer Intelligence', version: '1.0.3', stage: 'Production', primaryMetric: 'Silhouette 0.67', lastUpdated: '2026-08-08', healthStatus: 'Healthy' },
  { modelName: 'digital-bank-credit-risk', domain: 'Credit Intelligence', version: '0.4.1', stage: 'Development', primaryMetric: 'Recall 0.78', lastUpdated: '2026-08-09', healthStatus: 'Warning' },
  { modelName: 'digital-bank-fraud', domain: 'Fraud Intelligence', version: '2.1.0', stage: 'Production', primaryMetric: 'PR-AUC 0.89', lastUpdated: '2026-08-09', healthStatus: 'Healthy' },
]

export const mlExperimentsMock = [
  { experimentName: 'credit-risk-v2', runId: 'run-4812', model: 'digital-bank-credit-risk', datasetVersion: 'ds-2026-08', parameters: 'max_depth=5', metric: 'Recall 0.78', createdAt: '2026-08-09' },
  { experimentName: 'fraud-feature-v3', runId: 'run-4813', model: 'digital-bank-fraud', datasetVersion: 'ds-2026-08', parameters: 'threshold=0.62', metric: 'PR-AUC 0.89', createdAt: '2026-08-08' },
]

export const modelRegistryMock = [
  { registeredModel: 'digital-bank-churn', version: '1.2.0', stage: 'Production', artifactLocation: 's3://artifacts/churn/1.2.0', owner: 'ml-platform', status: 'Ready' },
  { registeredModel: 'digital-bank-fraud', version: '2.1.0', stage: 'Staging', artifactLocation: 's3://artifacts/fraud/2.1.0', owner: 'fraud-ml', status: 'Ready' },
]

export const deploymentsMock = [
  { model: 'digital-bank-churn', version: '1.2.0', environment: 'DEV', deploymentTime: '2026-08-09 08:30', apiEndpoint: '/api/v1/models/churn', status: 'Healthy' },
  { model: 'digital-bank-fraud', version: '2.1.0', environment: 'STAGING', deploymentTime: '2026-08-08 21:10', apiEndpoint: '/api/v1/models/fraud', status: 'Healthy' },
]

export const monitoringMock = {
  predictionsToday: 12480,
  errorRate: '0.18%',
  p95Latency: '142 ms',
  modelHealth: 'Healthy',
  predictionDistribution: [32, 41, 27],
  recentAlerts: ['Latency within target', 'One retry burst detected'],
  predictionsHistory: [9800, 10200, 10650, 11100, 10800, 11400, 11900, 12100, 11800, 12300, 12150, 12480],
  errorRateHistory: [0.31, 0.28, 0.24, 0.26, 0.22, 0.2, 0.19, 0.21, 0.18, 0.17, 0.19, 0.18],
  latencyHistory: [168, 161, 155, 158, 150, 147, 145, 149, 144, 141, 143, 142],
}

export const driftMock = {
  featureDrift: 'Warning',
  predictionDrift: 'Healthy',
  dataQualityChanges: 'Stable',
  driftSeverity: 'Warning',
  lastChecked: '2026-08-09 09:45',
}

export const retrainingMock = [
  { model: 'digital-bank-credit-risk', lastTrainingDate: '2026-08-01', lastEvaluation: '2026-08-02', triggerType: 'Scheduled', retrainingStatus: 'Ready', candidateModel: 'credit-risk-candidate-3' },
  { model: 'digital-bank-fraud', lastTrainingDate: '2026-08-05', lastEvaluation: '2026-08-06', triggerType: 'Feature Drift', retrainingStatus: 'Queued', candidateModel: 'fraud-candidate-7' },
]
