import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { describe, expect, it } from 'vitest'
import { Sidebar } from './Sidebar'
import { modules } from './moduleConfig'

describe('Sidebar', () => {
  it('renders only the active module pages', () => {
    const fraudModule = modules.find((module) => module.key === 'fraud')!

    render(
      <MemoryRouter>
        <Sidebar module={fraudModule} />
      </MemoryRouter>,
    )

    expect(screen.getByText('Fraud Intelligence')).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Fraud Detection' })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Debugging' })).toBeInTheDocument()
    expect(screen.queryByRole('link', { name: 'Customer 360' })).not.toBeInTheDocument()
  })
})
