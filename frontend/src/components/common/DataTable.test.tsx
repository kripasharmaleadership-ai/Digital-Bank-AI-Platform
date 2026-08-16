import { render, screen, fireEvent, within } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { DataTable } from './DataTable'

type Row = { name: string; score: number }
const rows: Row[] = [
  { name: 'Charlie', score: 3 },
  { name: 'Alice', score: 1 },
  { name: 'Bob', score: 2 },
]

function nameColumnValues() {
  return screen.getAllByRole('row').slice(1).map((row) => within(row).getAllByRole('cell')[0].textContent)
}

describe('DataTable', () => {
  it('sorts ascending then descending when a sortable header is clicked', () => {
    render(
      <DataTable<Row>
        columns={[
          { header: 'Name', render: (row) => row.name, sortValue: (row) => row.name },
          { header: 'Score', render: (row) => row.score, sortValue: (row) => row.score },
        ]}
        rows={rows}
      />,
    )

    expect(nameColumnValues()).toEqual(['Charlie', 'Alice', 'Bob'])

    fireEvent.click(screen.getByRole('button', { name: /Name/ }))
    expect(nameColumnValues()).toEqual(['Alice', 'Bob', 'Charlie'])

    fireEvent.click(screen.getByRole('button', { name: /Name/ }))
    expect(nameColumnValues()).toEqual(['Charlie', 'Bob', 'Alice'])
  })

  it('filters rows by the text query when filterable', () => {
    render(
      <DataTable<Row>
        columns={[{ header: 'Name', render: (row) => row.name, sortValue: (row) => row.name }]}
        rows={rows}
        filterable
      />,
    )

    fireEvent.change(screen.getByLabelText('Filter table rows'), { target: { value: 'ali' } })
    expect(screen.getByText('Alice')).toBeInTheDocument()
    expect(screen.queryByText('Bob')).not.toBeInTheDocument()
  })
})
