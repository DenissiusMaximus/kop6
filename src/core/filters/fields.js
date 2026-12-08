import { CONTINENTS } from '../countries/continents.js';
import { sortOptions } from './defaults.js';

export const filterFields = [
  { name: 'search', label: 'Пошук країни', type: 'search', placeholder: 'Наприклад, Ukraine' },
  {
    name: 'continent',
    label: 'Континент',
    type: 'select',
    options: [{ value: 'all', label: 'Усі' }, ...CONTINENTS.map((name) => ({ value: name, label: name }))],
  },
  { name: 'minCases', label: 'Мінімум випадків', type: 'number', placeholder: '0', min: 0 },
  { name: 'sort', label: 'Сортування (сервер)', type: 'select', options: sortOptions },
];
