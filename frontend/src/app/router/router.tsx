import { createBrowserRouter, Navigate } from 'react-router-dom'
import { AppShell } from '../layout/AppShell'
import { DashboardPage } from '../../domains/dashboard/DashboardPage'
import { Customer360Page } from '../../domains/customers/customer360/Customer360Page'
import { ChurnPredictionPage } from '../../domains/customers/churn/ChurnPredictionPage'
import { CustomerSegmentationPage } from '../../domains/customers/segmentation/CustomerSegmentationPage'
import { CreditRiskPage } from '../../domains/credit/risk/CreditRiskPage'
import { RiskScoringPage } from '../../domains/credit/scoring/RiskScoringPage'
import { CreditExplainabilityPage } from '../../domains/credit/explainability/CreditExplainabilityPage'
import { FraudDetectionPage } from '../../domains/fraud/detection/FraudDetectionPage'
import { FraudThresholdsPage } from '../../domains/fraud/thresholds/FraudThresholdsPage'
import { FraudEvaluationPage } from '../../domains/fraud/evaluation/FraudEvaluationPage'
import { FraudDebuggingPage } from '../../domains/fraud/debugging/FraudDebuggingPage'
import { MLOpsModelsPage } from '../../domains/mlops/models/MLOpsModelsPage'
import { MLOpsExperimentsPage } from '../../domains/mlops/experiments/MLOpsExperimentsPage'
import { MLOpsRegistryPage } from '../../domains/mlops/registry/MLOpsRegistryPage'
import { MLOpsDeploymentsPage } from '../../domains/mlops/deployments/MLOpsDeploymentsPage'
import { MLOpsMonitoringPage } from '../../domains/mlops/monitoring/MLOpsMonitoringPage'
import { MLOpsDriftPage } from '../../domains/mlops/drift/MLOpsDriftPage'
import { MLOpsRetrainingPage } from '../../domains/mlops/retraining/MLOpsRetrainingPage'
import { PlatformHealthPage } from '../../domains/system/health/PlatformHealthPage'
import { AuditPage } from '../../domains/system/audit/AuditPage'
import { SettingsPage } from '../../domains/system/settings/SettingsPage'

export const router = createBrowserRouter([
  {
    path: '/',
    element: <AppShell />,
    children: [
      { index: true, element: <Navigate to="/dashboard" replace /> },
      { path: 'dashboard', element: <DashboardPage /> },
      {
        path: 'customers',
        children: [
          { index: true, element: <Navigate to="/customers/360" replace /> },
          { path: '360', element: <Customer360Page /> },
          { path: 'churn', element: <ChurnPredictionPage /> },
          { path: 'segmentation', element: <CustomerSegmentationPage /> },
        ],
      },
      {
        path: 'credit',
        children: [
          { index: true, element: <Navigate to="/credit/risk" replace /> },
          { path: 'risk', element: <CreditRiskPage /> },
          { path: 'scoring', element: <RiskScoringPage /> },
          { path: 'explainability', element: <CreditExplainabilityPage /> },
        ],
      },
      {
        path: 'fraud',
        children: [
          { index: true, element: <Navigate to="/fraud/detection" replace /> },
          { path: 'detection', element: <FraudDetectionPage /> },
          { path: 'thresholds', element: <FraudThresholdsPage /> },
          { path: 'evaluation', element: <FraudEvaluationPage /> },
          { path: 'debugging', element: <FraudDebuggingPage /> },
        ],
      },
      {
        path: 'mlops',
        children: [
          { index: true, element: <Navigate to="/mlops/models" replace /> },
          { path: 'models', element: <MLOpsModelsPage /> },
          { path: 'experiments', element: <MLOpsExperimentsPage /> },
          { path: 'registry', element: <MLOpsRegistryPage /> },
          { path: 'deployments', element: <MLOpsDeploymentsPage /> },
          { path: 'monitoring', element: <MLOpsMonitoringPage /> },
          { path: 'drift', element: <MLOpsDriftPage /> },
          { path: 'retraining', element: <MLOpsRetrainingPage /> },
        ],
      },
      {
        path: 'system',
        children: [
          { index: true, element: <Navigate to="/system/health" replace /> },
          { path: 'health', element: <PlatformHealthPage /> },
          { path: 'audit', element: <AuditPage /> },
        ],
      },
      { path: 'settings', element: <SettingsPage /> },
    ],
  },
])
