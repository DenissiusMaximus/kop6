export const chartTypes = [
  { value: 'line', label: 'Лінійний' },
  { value: 'bar', label: 'Стовпчиковий' },
  { value: 'area', label: 'Область' },
];

export const metricSeries = [
  { key: 'cases', label: 'Випадки', color: 'primary', axis: 'left' },
  { key: 'recovered', label: 'Одужало', color: 'success', axis: 'left' },
  { key: 'deaths', label: 'Смерті', color: 'danger', axis: 'right' },
];
