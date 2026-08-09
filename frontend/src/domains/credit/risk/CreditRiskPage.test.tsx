import { fireEvent, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { renderWithProviders } from '../../../test/renderWithProviders'
import { CreditRiskPage } from './CreditRiskPage'

describe('CreditRiskPage', () => {
  it('renders a credit risk result after submit', async () => {
    renderWithProviders(<CreditRiskPage />)

    fireEvent.click(screen.getByRole('button', { name: 'Run Risk Assessment' }))

    expect(await screen.findByText('Credit Risk Result')).toBeInTheDocument()
    expect(screen.getByText('placeholder-credit-risk-v1')).toBeInTheDocument()
  })
})
