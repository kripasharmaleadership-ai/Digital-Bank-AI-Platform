import { fireEvent, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { renderWithProviders } from '../../../test/renderWithProviders'
import { FraudDetectionPage } from './FraudDetectionPage'

describe('FraudDetectionPage', () => {
  it('renders a fraud result with the decision after submit', async () => {
    renderWithProviders(<FraudDetectionPage />)

    fireEvent.click(screen.getByRole('button', { name: 'Run Fraud Check' }))

    expect(await screen.findByText('Fraud Result')).toBeInTheDocument()
    expect(screen.getByText('ALLOW')).toBeInTheDocument()
    expect(screen.getByText('placeholder-fraud-v1')).toBeInTheDocument()
  })
})
