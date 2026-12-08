import Stack from '../Stack/Stack.jsx';
import Select from './Select.jsx';

const options = [
  { value: 'all', label: 'Усі' },
  { value: 'europe', label: 'Європа' },
  { value: 'asia', label: 'Азія' },
];

export default {
  title: 'Atoms/Select',
  component: Select,
  tags: ['autodocs'],
  args: { options, invalid: false, disabled: false },
};

export const Playground = {};

export const States = {
  render: (args) => (
    <Stack>
      <Select {...args} />
      <Select {...args} invalid />
      <Select {...args} disabled />
    </Stack>
  ),
};
