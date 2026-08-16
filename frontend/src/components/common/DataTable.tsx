import { useMemo, useState, type ReactNode } from 'react'
import { ChevronUpDownIcon } from '../icons/ChevronUpDownIcon'
import { SearchIcon } from '../icons/SearchIcon'

type Column<T> = {
  header: string
  render: (row: T) => ReactNode
  sortValue?: (row: T) => string | number
  align?: 'left' | 'right'
}

type SortState = { columnIndex: number; direction: 'asc' | 'desc' } | null

type DataTableProps<T> = {
  columns: Array<Column<T>>
  rows: T[]
  getRowKey?: (row: T, index: number) => string | number
  filterable?: boolean
  filterPredicate?: (row: T, query: string) => boolean
}

export function DataTable<T>({ columns, rows, getRowKey, filterable = false, filterPredicate }: DataTableProps<T>) {
  const [sort, setSort] = useState<SortState>(null)
  const [query, setQuery] = useState('')

  const defaultFilterPredicate = (row: T, q: string) =>
    columns.some((column) => (column.sortValue ? String(column.sortValue(row)).toLowerCase().includes(q) : false))

  const filteredRows = useMemo(() => {
    if (!filterable || !query.trim()) return rows
    const normalized = query.trim().toLowerCase()
    const predicate = filterPredicate ?? defaultFilterPredicate
    return rows.filter((row) => predicate(row, normalized))
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [rows, query, filterable])

  const sortedRows = useMemo(() => {
    if (!sort) return filteredRows
    const column = columns[sort.columnIndex]
    if (!column.sortValue) return filteredRows
    const withKeys = filteredRows.map((row) => ({ row, key: column.sortValue!(row) }))
    withKeys.sort((a, b) => {
      if (a.key < b.key) return sort.direction === 'asc' ? -1 : 1
      if (a.key > b.key) return sort.direction === 'asc' ? 1 : -1
      return 0
    })
    return withKeys.map((entry) => entry.row)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filteredRows, sort])

  function toggleSort(columnIndex: number) {
    setSort((current) => {
      if (!current || current.columnIndex !== columnIndex) return { columnIndex, direction: 'asc' }
      if (current.direction === 'asc') return { columnIndex, direction: 'desc' }
      return null
    })
  }

  return (
    <div className="data-table-wrap">
      {filterable ? (
        <div className="data-table-filter">
          <SearchIcon />
          <input
            type="search"
            placeholder="Filter rows..."
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            aria-label="Filter table rows"
          />
        </div>
      ) : null}
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              {columns.map((column, index) => {
                const sortable = Boolean(column.sortValue)
                const isActive = sort?.columnIndex === index
                return (
                  <th
                    key={column.header}
                    className={column.align === 'right' ? 'align-right' : undefined}
                    aria-sort={isActive ? (sort!.direction === 'asc' ? 'ascending' : 'descending') : undefined}
                  >
                    {sortable ? (
                      <button type="button" className="table-sort-button" onClick={() => toggleSort(index)}>
                        {column.header}
                        <ChevronUpDownIcon className={isActive ? `sort-indicator sort-${sort!.direction}` : 'sort-indicator'} />
                      </button>
                    ) : (
                      column.header
                    )}
                  </th>
                )
              })}
            </tr>
          </thead>
          <tbody>
            {sortedRows.map((row, index) => (
              <tr key={getRowKey ? getRowKey(row, index) : index}>
                {columns.map((column) => (
                  <td key={column.header} className={column.align === 'right' ? 'align-right' : undefined}>
                    {column.render(row)}
                  </td>
                ))}
              </tr>
            ))}
            {sortedRows.length === 0 ? (
              <tr>
                <td colSpan={columns.length} className="data-table-empty">
                  No rows match this filter.
                </td>
              </tr>
            ) : null}
          </tbody>
        </table>
      </div>
    </div>
  )
}
