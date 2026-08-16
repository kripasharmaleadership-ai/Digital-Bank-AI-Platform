import { render, screen, act, fireEvent } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { ToastProvider, useToast } from './ToastProvider'

function Trigger() {
  const { showToast } = useToast()
  return <button onClick={() => showToast('success', 'Saved successfully')}>Show</button>
}

describe('ToastProvider', () => {
  it('shows a toast on demand and auto-dismisses it', () => {
    vi.useFakeTimers()
    render(
      <ToastProvider>
        <Trigger />
      </ToastProvider>,
    )

    fireEvent.click(screen.getByText('Show'))
    expect(screen.getByText('Saved successfully')).toBeInTheDocument()

    act(() => {
      vi.advanceTimersByTime(4000)
    })
    expect(screen.queryByText('Saved successfully')).not.toBeInTheDocument()
    vi.useRealTimers()
  })
})
