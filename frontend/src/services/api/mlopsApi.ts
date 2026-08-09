import { deploymentsMock, driftMock, mlExperimentsMock, mlModelsMock, modelRegistryMock, monitoringMock, retrainingMock } from '../../mocks/mlops'

export function getModels() {
  return Promise.resolve({ data: { models: mlModelsMock } })
}

export function getExperiments() {
  return Promise.resolve({ data: { experiments: mlExperimentsMock } })
}

export function getRegistry() {
  return Promise.resolve({ data: { models: modelRegistryMock } })
}

export function getDeployments() {
  return Promise.resolve({ data: { deployments: deploymentsMock } })
}

export function getMonitoring() {
  return Promise.resolve({ data: monitoringMock })
}

export function getDrift() {
  return Promise.resolve({ data: driftMock })
}

export function getRetraining() {
  return Promise.resolve({ data: { retraining: retrainingMock } })
}
