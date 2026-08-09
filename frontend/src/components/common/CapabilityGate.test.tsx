import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { CapabilityGate } from './CapabilityGate'

describe('CapabilityGate', () => {
  it('renders a professional empty state for a capability not yet implemented', () => {
    render(
      <CapabilityGate capability={{ chapter: 'Chapter 9', title: 'Experiments and Model Registry', summary: '', implemented: false }}>
        <p>Real content</p>
      </CapabilityGate>,
    )

    expect(screen.getByText('Introduced in Chapter 9 — Experiments and Model Registry')).toBeInTheDocument()
    expect(screen.queryByText('Real content')).not.toBeInTheDocument()
  })

  it('renders the underlying content when the capability is implemented', () => {
    render(
      <CapabilityGate capability={{ chapter: 'Chapter 9', title: 'Models', summary: '', implemented: true }}>
        <p>Real content</p>
      </CapabilityGate>,
    )

    expect(screen.getByText('Real content')).toBeInTheDocument()
  })
})
