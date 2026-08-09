export type NavGroup = {
  label: string
  items: Array<{ label: string; to: string }>
}

export const navigationGroups: NavGroup[] = [
  { label: 'Overview', items: [{ label: 'Dashboard', to: '/dashboard' }] },
  {
    label: 'Customer Intelligence',
    items: [
      { label: 'Customer 360', to: '/customers/360' },
      { label: 'Churn Prediction', to: '/customers/churn' },
      { label: 'Customer Segmentation', to: '/customers/segmentation' },
    ],
  },
  {
    label: 'Credit Intelligence',
    items: [
      { label: 'Credit Risk', to: '/credit/risk' },
      { label: 'Risk Scoring', to: '/credit/scoring' },
      { label: 'Explainability', to: '/credit/explainability' },
    ],
  },
  {
    label: 'Fraud Intelligence',
    items: [
      { label: 'Fraud Detection', to: '/fraud/detection' },
      { label: 'Thresholds', to: '/fraud/thresholds' },
      { label: 'Evaluation', to: '/fraud/evaluation' },
      { label: 'Debugging', to: '/fraud/debugging' },
    ],
  },
  {
    label: 'ML Operations',
    items: [
      { label: 'Models', to: '/mlops/models' },
      { label: 'Experiments', to: '/mlops/experiments' },
      { label: 'Registry', to: '/mlops/registry' },
      { label: 'Deployments', to: '/mlops/deployments' },
      { label: 'Monitoring', to: '/mlops/monitoring' },
      { label: 'Drift', to: '/mlops/drift' },
      { label: 'Retraining', to: '/mlops/retraining' },
    ],
  },
  { label: 'System', items: [{ label: 'Health', to: '/system/health' }, { label: 'Audit', to: '/system/audit' }] },
  { label: 'Settings', items: [{ label: 'Settings', to: '/settings' }] },
]
