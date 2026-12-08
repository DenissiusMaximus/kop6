import { useState } from 'react';
import SegmentedControl from './SegmentedControl.jsx';

const options = [
  { value: 'line', label: 'Лінійний' },
  { value: 'bar', label: 'Стовпчиковий' },
  { value: 'area', label: 'Область' },
];

export default {
  title: 'Molecules/SegmentedControl',
  component: SegmentedControl,
  tags: ['autodocs'],
  args: { options, value: 'line', label: 'Тип графіка' },
};

export const Default = {};

export const Interactive = {
  render: (args) => {
    const [value, setValue] = useState('bar');
    return <SegmentedControl {...args} value={value} onChange={setValue} />;
  },
};
