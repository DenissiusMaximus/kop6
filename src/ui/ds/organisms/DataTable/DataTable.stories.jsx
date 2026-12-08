import { useState } from 'react';
import Badge from '../../atoms/Badge/Badge.jsx';
import DataTable from './DataTable.jsx';

const rows = [
  { id: 1, name: 'Ukraine', value: 5557995, status: 'ok' },
  { id: 2, name: 'France', value: 40138560, status: 'ok' },
  { id: 3, name: 'Japan', value: 33803572, status: 'warn' },
];

const columns = [
  { key: 'name', label: 'Назва', sortable: true },
  { key: 'value', label: 'Значення', sortable: true, numeric: true },
  {
    key: 'status',
    label: 'Статус',
    render: (row) => <Badge tone={row.status === 'ok' ? 'success' : 'warning'}>{row.status}</Badge>,
  },
];

export default {
  title: 'Organisms/DataTable',
  component: DataTable,
  tags: ['autodocs'],
  args: { columns, rows, getRowKey: (row) => row.id, sortKey: 'value', direction: 'desc', onSort: () => {} },
};

export const Default = {};

export const Clickable = { args: { onRowClick: () => {} } };

export const Sortable = {
  render: (args) => {
    const [sort, setSort] = useState({ key: 'value', direction: 'desc' });
    const sorted = [...rows].sort((a, b) => {
      const factor = sort.direction === 'asc' ? 1 : -1;
      return a[sort.key] > b[sort.key] ? factor : -factor;
    });
    function handleSort(key) {
      setSort((current) => ({ key, direction: current.key === key && current.direction === 'desc' ? 'asc' : 'desc' }));
    }
    return <DataTable {...args} rows={sorted} sortKey={sort.key} direction={sort.direction} onSort={handleSort} />;
  },
};
