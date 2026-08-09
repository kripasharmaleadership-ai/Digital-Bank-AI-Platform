import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { FraudEvaluationPage } from './FraudEvaluationPage'

describe('FraudEvaluationPage', () => {
  it('renders evaluation metrics and comparison table', () => {
    render(<FraudEvaluationPage />)

    expect(screen.getByText('Fraud Model Evaluation')).toBeInTheDocument()
    expect(screen.getByText('0.91')).toBeInTheDocument()
    expect(screen.getByText('digital-bank-fraud-v1')).toBeInTheDocument()
  })
})
