import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { Customer360Page } from './Customer360Page'

describe('Customer360Page', () => {
  it('renders the synthetic customer profile', () => {
    render(<Customer360Page />)

    expect(screen.getByText('Customer 360')).toBeInTheDocument()
    expect(screen.getByText('Synthetic Customer 1024')).toBeInTheDocument()
    expect(screen.getByText('Digital-First Professionals')).toBeInTheDocument()
  })
})
