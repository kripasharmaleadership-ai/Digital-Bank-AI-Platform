import type { ReactNode } from 'react'

type Column<T> = {
  header: string
  render: (row: T) => string | number | ReactNode
}

type Props<T> = {
  columns: Array<Column<T>>
  rows: T[]
}

export function DataTable<T>({ columns, rows }: Props<T>) {
  return (
    <div className="table-wrap">
      <table>
        <thead>
          <tr>
            {columns.map((column) => (
              <th key={column.header}>{column.header}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, index) => (
            <tr key={index}>
              {columns.map((column) => (
                <td key={column.header}>{column.render(row)}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
