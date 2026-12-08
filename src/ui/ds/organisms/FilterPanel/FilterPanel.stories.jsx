import FilterPanel from './FilterPanel.jsx';

const fields = [
  { name: 'search', label: 'Пошук', type: 'search', placeholder: 'Назва' },
  {
    name: 'category',
    label: 'Категорія',
    type: 'select',
    options: [
      { value: 'all', label: 'Усі' },
      { value: 'a', label: 'Категорія A' },
    ],
  },
  { name: 'min', label: 'Мінімум', type: 'number', placeholder: '0', min: 0 },
];

export default {
  title: 'Organisms/FilterPanel',
  component: FilterPanel,
  tags: ['autodocs'],
  args: { fields, register: (name) => ({ name }), onReset: () => {}, resetLabel: 'Скинути фільтри' },
};

export const Default = {};

export const SingleField = { args: { fields: fields.slice(0, 1) } };
