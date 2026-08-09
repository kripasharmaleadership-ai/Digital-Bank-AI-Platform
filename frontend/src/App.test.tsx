import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import App from './App'

function renderAt(path: string) {
  window.history.pushState({}, '', path)
  return render(<App />)
}

describe('App shell', () => {
  it('renders the dashboard, then navigates into a module and shows its scoped sidebar', async () => {
    renderAt('/dashboard')

    expect(screen.getByText('Digital Bank')).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Dashboard' })).toBeInTheDocument()
    expect(screen.getByText('Customer Intelligence')).toBeInTheDocument()

    fireEvent.click(screen.getByRole('link', { name: /Fraud Intelligence/ }))

    expect(await screen.findByRole('heading', { name: 'Fraud Detection' })).toBeInTheDocument()
    expect(screen.getByLabelText('Fraud Intelligence navigation')).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Debugging' })).toBeInTheDocument()
  })
})
