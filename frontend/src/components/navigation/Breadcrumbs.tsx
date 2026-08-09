import { Link, useLocation } from 'react-router-dom'

const labels: Record<string, string> = {
  dashboard: 'Dashboard',
  customers: 'Customer Intelligence',
  credit: 'Credit Intelligence',
  fraud: 'Fraud Intelligence',
  mlops: 'ML Operations',
  system: 'System',
  settings: 'Settings',
  '360': 'Customer 360',
  churn: 'Churn Prediction',
  segmentation: 'Customer Segmentation',
  risk: 'Credit Risk',
  scoring: 'Risk Scoring',
  explainability: 'Explainability',
  detection: 'Fraud Detection',
  thresholds: 'Threshold Optimization',
  evaluation: 'Fraud Evaluation',
  debugging: 'Production Debugging',
  models: 'Models',
  experiments: 'Experiments',
  registry: 'Model Registry',
  deployments: 'Deployments',
  monitoring: 'Monitoring',
  drift: 'Drift',
  retraining: 'Retraining',
  health: 'Health',
  audit: 'Audit',
}

export function Breadcrumbs() {
  const location = useLocation()
  const segments = location.pathname.split('/').filter(Boolean)

  return (
    <nav className="breadcrumbs" aria-label="Breadcrumbs">
      <Link to="/dashboard">Home</Link>
      {segments.map((segment, index) => {
        const to = `/${segments.slice(0, index + 1).join('/')}`
        return (
          <span key={to}>
            <span className="breadcrumb-separator">/</span>
            <Link to={to}>{labels[segment] ?? segment}</Link>
          </span>
        )
      })}
    </nav>
  )
}
