import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { RadialGauge } from './RadialGauge'

describe('RadialGauge', () => {
  it('renders the formatted value and label', () => {
    render(<RadialGauge value={0.27} max={1} label="Probability" />)
    expect(screen.getByText('27%')).toBeInTheDocument()
    expect(screen.getByText('Probability')).toBeInTheDocument()
  })

  it('supports a custom formatter and max for non-probability scores', () => {
    render(<RadialGauge value={82} max={100} label="Composite" formatValue={(value) => Math.round(value).toString()} />)
    expect(screen.getByText('82')).toBeInTheDocument()
  })
})
