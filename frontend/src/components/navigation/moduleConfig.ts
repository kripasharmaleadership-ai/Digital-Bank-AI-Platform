export type ModuleAccent = 'blue' | 'purple' | 'orange' | 'teal' | 'slate'

export type ModulePage = {
  label: string
  to: string
}

export type ModuleDef = {
  key: string
  label: string
  shortCode: string
  accent: ModuleAccent
  description: string
  basePath: string
  pages: ModulePage[]
}

export const modules: ModuleDef[] = [
  {
    key: 'customers',
    label: 'Customer Intelligence',
    shortCode: 'CI',
    accent: 'blue',
    description: 'Unified customer profiles, churn prediction, and behavioral segmentation.',
    basePath: '/customers',
    pages: [
      { label: 'Customer 360', to: '/customers/360' },
      { label: 'Churn Prediction', to: '/customers/churn' },
      { label: 'Customer Segmentation', to: '/customers/segmentation' },
    ],
  },
  {
    key: 'credit',
    label: 'Credit Intelligence',
    shortCode: 'CR',
    accent: 'purple',
    description: 'Underwriting risk prediction, composite scoring, and model explainability.',
    basePath: '/credit',
    pages: [
      { label: 'Credit Risk', to: '/credit/risk' },
      { label: 'Risk Scoring', to: '/credit/scoring' },
      { label: 'Explainability', to: '/credit/explainability' },
    ],
  },
  {
    key: 'fraud',
    label: 'Fraud Intelligence',
    shortCode: 'FR',
    accent: 'orange',
    description: 'Real-time transaction screening, threshold tuning, and production diagnostics.',
    basePath: '/fraud',
    pages: [
      { label: 'Fraud Detection', to: '/fraud/detection' },
      { label: 'Threshold Optimization', to: '/fraud/thresholds' },
      { label: 'Evaluation', to: '/fraud/evaluation' },
      { label: 'Debugging', to: '/fraud/debugging' },
    ],
  },
  {
    key: 'mlops',
    label: 'ML Operations',
    shortCode: 'ML',
    accent: 'teal',
    description: 'Model registry, experiment tracking, deployments, monitoring, and retraining.',
    basePath: '/mlops',
    pages: [
      { label: 'Models', to: '/mlops/models' },
      { label: 'Experiments', to: '/mlops/experiments' },
      { label: 'Registry', to: '/mlops/registry' },
      { label: 'Deployments', to: '/mlops/deployments' },
      { label: 'Monitoring', to: '/mlops/monitoring' },
      { label: 'Drift', to: '/mlops/drift' },
      { label: 'Retraining', to: '/mlops/retraining' },
    ],
  },
  {
    key: 'system',
    label: 'System',
    shortCode: 'SY',
    accent: 'slate',
    description: 'Platform health and governance audit trail for the banking console.',
    basePath: '/system',
    pages: [
      { label: 'Health', to: '/system/health' },
      { label: 'Audit', to: '/system/audit' },
    ],
  },
]

export function findModuleForPath(pathname: string): ModuleDef | undefined {
  return modules.find((module) => pathname.startsWith(module.basePath))
}
