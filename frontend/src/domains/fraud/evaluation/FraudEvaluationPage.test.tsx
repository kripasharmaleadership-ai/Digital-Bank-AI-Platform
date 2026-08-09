import { screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { renderWithProviders } from '../../../test/renderWithProviders'
import { FraudEvaluationPage } from './FraudEvaluationPage'

describe('FraudEvaluationPage', () => {
  it('renders evaluation metrics and comparison table', async () => {
    renderWithProviders(<FraudEvaluationPage />)

    expect(screen.getByText('Fraud Model Evaluation')).toBeInTheDocument()
    expect(await screen.findByText('0.96')).toBeInTheDocument()
    expect(screen.getByText('digital-bank-fraud-v1')).toBeInTheDocument()
  })
})
