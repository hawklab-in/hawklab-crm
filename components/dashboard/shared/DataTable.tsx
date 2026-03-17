interface Column<T> {
  key: string
  header: string
  render: (row: T) => React.ReactNode
}

interface DataTableProps<T extends { id: string }> {
  columns: Column<T>[]
  rows: T[]
  emptyMessage?: string
}

/** Generic table used across all list pages. */
export function DataTable<T extends { id: string }>({ columns, rows, emptyMessage = 'No records found.' }: DataTableProps<T>) {
  return (
    <div className="glass-card overflow-hidden">
      <table className="w-full text-sm">
        <thead className="border-b border-[var(--bg-border)] bg-[var(--bg-elevated)]">
          <tr>
            {columns.map((col) => (
              <th key={col.key} className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]">
                {col.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.length === 0 ? (
            <tr>
              <td colSpan={columns.length} className="px-4 py-8 text-center text-[var(--text-muted)]">
                {emptyMessage}
              </td>
            </tr>
          ) : (
            rows.map((row) => (
              <tr key={row.id} className="border-b border-[var(--bg-border)] last:border-0 hover:bg-[var(--bg-elevated)]/50 transition">
                {columns.map((col) => (
                  <td key={col.key} className="px-4 py-3 text-[var(--text-primary)]">
                    {col.render(row)}
                  </td>
                ))}
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  )
}
