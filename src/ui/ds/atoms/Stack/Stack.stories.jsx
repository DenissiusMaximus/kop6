import Badge from '../Badge/Badge.jsx';
import Stack from './Stack.jsx';

export default {
  title: 'Atoms/Stack',
  component: Stack,
  tags: ['autodocs'],
  args: { direction: 'column', gap: 'md', align: 'stretch', justify: 'start', wrap: false },
  argTypes: {
    direction: { control: 'select', options: ['column', 'row'] },
    gap: { control: 'select', options: ['none', 'xs', 'sm', 'md', 'lg', 'xl'] },
    align: { control: 'select', options: ['start', 'center', 'end', 'stretch'] },
    justify: { control: 'select', options: ['start', 'center', 'between', 'end'] },
  },
  render: (args) => (
    <Stack {...args}>
      <Badge tone="primary">Один</Badge>
      <Badge tone="success">Два</Badge>
      <Badge tone="warning">Три</Badge>
    </Stack>
  ),
};

export const Playground = {};

export const Row = { args: { direction: 'row', align: 'center' } };
