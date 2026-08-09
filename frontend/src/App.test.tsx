import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { describe, expect, it } from 'vitest'
import { AppShell } from './App'

describe('App shell', () => {
  it('renders the dashboard navigation and overview', () => {
    render(
      <MemoryRouter initialEntries={['/']}>
        <AppShell />
      </MemoryRouter>,
    )

    expect(screen.getByText('Digital Bank AI Platform')).toBeInTheDocument()
    expect(screen.getByText('Overview')).toBeInTheDocument()
  })
})
