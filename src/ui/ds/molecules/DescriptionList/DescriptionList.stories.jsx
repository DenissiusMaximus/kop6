import DescriptionList from './DescriptionList.jsx';

const items = [
  { label: 'Континент', value: 'Europe' },
  { label: 'Населення', value: '43 192 122' },
  { label: 'Випадки', value: '5 557 995' },
  { label: 'Одужало', value: '5 445 577' },
  { label: 'Смерті', value: '112 418' },
  { label: 'Тести', value: '32 603 805' },
];

export default {
  title: 'Molecules/DescriptionList',
  component: DescriptionList,
  tags: ['autodocs'],
  args: { items, columns: 3 },
  argTypes: { columns: { control: 'select', options: [1, 2, 3, 4] } },
};

export const Default = {};

export const TwoColumns = { args: { columns: 2 } };
