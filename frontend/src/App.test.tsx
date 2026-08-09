import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import App from './App'

function renderAt(path: string) {
  window.history.pushState({}, '', path)
  return render(<App />)
}

describe('App shell', () => {
  it('renders the unified banking workspace', () => {
    renderAt('/dashboard')

    expect(screen.getByText('Digital Bank AI Platform')).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Dashboard' })).toBeInTheDocument()
    expect(screen.getByText('Customer Intelligence')).toBeInTheDocument()
  })
})
