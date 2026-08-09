export type BookCapability = {
  chapter: string
  title: string
  summary: string
  implemented: boolean
}

export const bookCapabilities: Record<string, BookCapability> = {
  customer360: {
    chapter: 'Chapter 3',
    title: 'Customer 360',
    summary: 'Unified customer profile, product holdings, and engagement summary.',
    implemented: true,
  },
  churn: {
    chapter: 'Chapter 3',
    title: 'Churn Prediction',
    summary: 'Placeholder churn scoring form and result card.',
    implemented: true,
  },
  segmentation: {
    chapter: 'Chapter 6',
    title: 'Customer Segmentation',
    summary: 'Segment overview with synthetic banking personas.',
    implemented: true,
  },
  creditRisk: {
    chapter: 'Chapter 5',
    title: 'Credit Risk Prediction',
    summary: 'Credit risk form with deterministic mock outputs.',
    implemented: true,
  },
  riskScoring: {
    chapter: 'Chapter 5',
    title: 'Risk Scoring',
    summary: 'Visual risk score breakdown for banking readers.',
    implemented: true,
  },
  explainability: {
    chapter: 'Chapter 5',
    title: 'Explainability',
    summary: 'Explainability placeholder ready for future SHAP integration.',
    implemented: true,
  },
  fraudDetection: {
    chapter: 'Chapter 7',
    title: 'Fraud Detection',
    summary: 'Transaction fraud prediction form and results panel.',
    implemented: true,
  },
  thresholds: {
    chapter: 'Chapter 7',
    title: 'Threshold Optimization',
    summary: 'Threshold view with read-only evaluation metrics.',
    implemented: true,
  },
  evaluation: {
    chapter: 'Chapter 7',
    title: 'Fraud Model Evaluation',
    summary: 'Evaluation dashboard with comparison table.',
    implemented: true,
  },
  debugging: {
    chapter: 'Chapter 10',
    title: 'Production Debugging',
    summary: 'Incident and alert view for production diagnosis.',
    implemented: true,
  },
  models: {
    chapter: 'Chapter 9',
    title: 'Models',
    summary: 'Registered models overview for ML operations.',
    implemented: true,
  },
  experiments: {
    chapter: 'Chapter 9',
    title: 'Experiments',
    summary: 'Experiment tracking layout for future MLflow wiring.',
    implemented: true,
  },
  registry: {
    chapter: 'Chapter 9',
    title: 'Model Registry',
    summary: 'Registry listing with stage and artifact information.',
    implemented: true,
  },
  deployments: {
    chapter: 'Chapter 12',
    title: 'Deployments',
    summary: 'Deployment table and environment-aware status.',
    implemented: true,
  },
  monitoring: {
    chapter: 'Chapter 13',
    title: 'Monitoring',
    summary: 'Operational health, latency, and alert summaries.',
    implemented: true,
  },
  drift: {
    chapter: 'Chapter 13',
    title: 'Drift',
    summary: 'Feature and prediction drift placeholders.',
    implemented: true,
  },
  retraining: {
    chapter: 'Chapter 13',
    title: 'Retraining',
    summary: 'Retraining workflow scaffold for future chapters.',
    implemented: true,
  },
  health: {
    chapter: 'Chapter 13',
    title: 'Platform Health',
    summary: 'System health and readiness overview.',
    implemented: true,
  },
}
