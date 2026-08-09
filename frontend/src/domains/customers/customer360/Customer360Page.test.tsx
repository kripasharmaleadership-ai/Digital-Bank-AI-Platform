import { screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { renderWithProviders } from '../../../test/renderWithProviders'
import { Customer360Page } from './Customer360Page'

describe('Customer360Page', () => {
  it('renders the synthetic customer profile', async () => {
    renderWithProviders(<Customer360Page />)

    expect(screen.getByText('Customer 360')).toBeInTheDocument()
    expect(await screen.findByText('Synthetic Customer 1024')).toBeInTheDocument()
    expect(screen.getByText('Digital-First Professionals', { exact: false })).toBeInTheDocument()
  })
})
