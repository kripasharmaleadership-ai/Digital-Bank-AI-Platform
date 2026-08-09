import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { describe, expect, it } from 'vitest'
import { Sidebar } from './Sidebar'

describe('Sidebar', () => {
  it('renders the banking module navigation groups', () => {
    render(
      <MemoryRouter>
        <Sidebar />
      </MemoryRouter>,
    )

    expect(screen.getByText('Customer Intelligence')).toBeInTheDocument()
    expect(screen.getByText('Credit Intelligence')).toBeInTheDocument()
    expect(screen.getByText('Fraud Intelligence')).toBeInTheDocument()
    expect(screen.getByText('ML Operations')).toBeInTheDocument()
  })
})
