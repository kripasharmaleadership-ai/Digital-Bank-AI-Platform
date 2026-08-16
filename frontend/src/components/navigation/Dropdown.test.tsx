import { render, screen, fireEvent } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { describe, expect, it } from 'vitest'
import { Dropdown } from './Dropdown'

function renderDropdown() {
  return render(
    <MemoryRouter>
      <Dropdown trigger={(props) => <button {...props}>Open</button>}>
        <button className="dropdown-item">Item</button>
      </Dropdown>
    </MemoryRouter>,
  )
}

describe('Dropdown', () => {
  it('opens on trigger click and closes on outside click', () => {
    renderDropdown()

    expect(screen.queryByRole('menu')).not.toBeInTheDocument()
    fireEvent.click(screen.getByText('Open'))
    expect(screen.getByRole('menu')).toBeInTheDocument()

    fireEvent.mouseDown(document.body)
    expect(screen.queryByRole('menu')).not.toBeInTheDocument()
  })

  it('closes on Escape', () => {
    renderDropdown()

    fireEvent.click(screen.getByText('Open'))
    expect(screen.getByRole('menu')).toBeInTheDocument()
    fireEvent.keyDown(document, { key: 'Escape' })
    expect(screen.queryByRole('menu')).not.toBeInTheDocument()
  })
})
