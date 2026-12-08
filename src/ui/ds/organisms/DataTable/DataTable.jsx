import { cx } from '../../cx.js';

export default function DataTable({ columns, rows, getRowKey, sortKey, direction, onSort, onRowClick }) {
  return (
    <div className="max-h-scroll overflow-auto rounded-md border border-border">
      <table className="w-full text-sm">
        <thead className="sticky top-none bg-surface-muted text-left text-muted">
          <tr>
            {columns.map((column) => (
              <th
                key={column.key}
                aria-sort={sortKey === column.key ? (direction === 'asc' ? 'ascending' : 'descending') : undefined}
                className={cx(
                  'px-md py-sm font-medium',
                  column.numeric && 'text-right',
                  column.sortable && 'cursor-pointer select-none hover:text-fg',
                )}
                onClick={column.sortable ? () => onSort(column.key) : undefined}
              >
                {column.label}
                {sortKey === column.key && (direction === 'asc' ? ' ▲' : ' ▼')}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-border">
          {rows.map((row) => (
            <tr
              key={getRowKey(row)}
              tabIndex={onRowClick ? 0 : undefined}
              className={cx('text-fg', onRowClick && 'cursor-pointer hover:bg-surface-muted')}
              onClick={onRowClick ? () => onRowClick(row) : undefined}
              onKeyDown={onRowClick ? (event) => event.key === 'Enter' && onRowClick(row) : undefined}
            >
              {columns.map((column) => (
                <td key={column.key} className={cx('px-md py-sm', column.numeric && 'text-right')}>
                  {column.render ? column.render(row) : row[column.key]}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
