import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { MLOpsModelsPage } from './MLOpsModelsPage'

describe('MLOpsModelsPage', () => {
  it('renders the model registry summary', () => {
    render(<MLOpsModelsPage />)

    expect(screen.getByText('Models')).toBeInTheDocument()
    expect(screen.getByText('digital-bank-churn')).toBeInTheDocument()
    expect(screen.getByText('digital-bank-fraud')).toBeInTheDocument()
  })
})
