import { screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { describe, expect, it } from 'vitest'
import { renderWithProviders } from '../../test/renderWithProviders'
import { DashboardPage } from './DashboardPage'

describe('DashboardPage', () => {
  it('renders a clickable card for every module', () => {
    renderWithProviders(
      <MemoryRouter>
        <DashboardPage />
      </MemoryRouter>,
    )

    expect(screen.getByRole('link', { name: /Customer Intelligence/ })).toHaveAttribute('href', '/customers/360')
    expect(screen.getByRole('link', { name: /Credit Intelligence/ })).toHaveAttribute('href', '/credit/risk')
    expect(screen.getByRole('link', { name: /Fraud Intelligence/ })).toHaveAttribute('href', '/fraud/detection')
    expect(screen.getByRole('link', { name: /ML Operations/ })).toHaveAttribute('href', '/mlops/models')
    expect(screen.getByRole('link', { name: /System/ })).toHaveAttribute('href', '/system/health')
  })
})
