import { screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { renderWithProviders } from '../../../test/renderWithProviders'
import { MLOpsModelsPage } from './MLOpsModelsPage'
import * as mlopsApi from '../../../services/api/mlopsApi'

describe('MLOpsModelsPage', () => {
  it('renders the model registry summary', async () => {
    renderWithProviders(<MLOpsModelsPage />)

    expect(screen.getByText('Models')).toBeInTheDocument()
    expect(await screen.findByText('digital-bank-churn')).toBeInTheDocument()
    expect(screen.getByText('digital-bank-fraud')).toBeInTheDocument()
  })

  it('shows an error state when the model list cannot be loaded', async () => {
    vi.spyOn(mlopsApi, 'getModels').mockRejectedValueOnce(new Error('network error'))

    renderWithProviders(<MLOpsModelsPage />)

    expect(await screen.findByRole('alert')).toHaveTextContent('Models unavailable')
  })
})
