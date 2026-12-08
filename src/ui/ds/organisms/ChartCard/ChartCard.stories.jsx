import { useState } from 'react';
import SegmentedControl from '../../molecules/SegmentedControl/SegmentedControl.jsx';
import ChartCard from './ChartCard.jsx';

const data = [
  { name: 'Пн', cases: 120000, recovered: 90000, deaths: 1200 },
  { name: 'Вт', cases: 150000, recovered: 110000, deaths: 1500 },
  { name: 'Ср', cases: 170000, recovered: 140000, deaths: 1900 },
  { name: 'Чт', cases: 210000, recovered: 160000, deaths: 2300 },
  { name: 'Пт', cases: 260000, recovered: 190000, deaths: 2600 },
];

const series = [
  { key: 'cases', label: 'Випадки', color: 'primary', axis: 'left' },
  { key: 'recovered', label: 'Одужало', color: 'success', axis: 'left' },
  { key: 'deaths', label: 'Смерті', color: 'danger', axis: 'right' },
];

const options = [
  { value: 'line', label: 'Лінійний' },
  { value: 'bar', label: 'Стовпчиковий' },
  { value: 'area', label: 'Область' },
];

export default {
  title: 'Organisms/ChartCard',
  component: ChartCard,
  tags: ['autodocs'],
  args: { title: 'Динаміка', type: 'line', data, xKey: 'name', series },
  argTypes: { type: { control: 'select', options: ['line', 'bar', 'area'] } },
};

export const Line = {};

export const Bar = { args: { type: 'bar' } };

export const Area = { args: { type: 'area' } };

export const WithSwitch = {
  render: (args) => {
    const [type, setType] = useState('bar');
    return (
      <ChartCard
        {...args}
        type={type}
        actions={<SegmentedControl label="Тип графіка" options={options} value={type} onChange={setType} />}
      />
    );
  },
};
