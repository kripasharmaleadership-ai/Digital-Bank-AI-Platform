import { fireEvent, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { renderWithProviders } from '../../../test/renderWithProviders'
import { ChurnPredictionPage } from './ChurnPredictionPage'

describe('ChurnPredictionPage', () => {
  it('renders a churn prediction result after submit', async () => {
    renderWithProviders(<ChurnPredictionPage />)

    fireEvent.click(screen.getByRole('button', { name: 'Predict Churn' }))

    expect(await screen.findByText('Churn Result')).toBeInTheDocument()
    expect(screen.getByText('placeholder-churn-v1')).toBeInTheDocument()
  })
})
