import Stack from '../Stack/Stack.jsx';
import Button from './Button.jsx';

export default {
  title: 'Atoms/Button',
  component: Button,
  tags: ['autodocs'],
  args: { children: 'Кнопка', variant: 'primary', size: 'md', disabled: false },
  argTypes: {
    variant: { control: 'select', options: ['primary', 'secondary', 'ghost', 'subtle', 'warning', 'danger'] },
    size: { control: 'select', options: ['sm', 'md', 'lg'] },
  },
};

export const Playground = {};

export const Variants = {
  render: (args) => (
    <Stack direction="row" wrap>
      <Button {...args} variant="primary">Primary</Button>
      <Button {...args} variant="secondary">Secondary</Button>
      <Button {...args} variant="ghost">Ghost</Button>
      <Button {...args} variant="subtle">Subtle</Button>
      <Button {...args} variant="warning">Warning</Button>
      <Button {...args} variant="danger">Danger</Button>
    </Stack>
  ),
};

export const Sizes = {
  render: (args) => (
    <Stack direction="row" align="center" wrap>
      <Button {...args} size="sm">Малий</Button>
      <Button {...args} size="md">Середній</Button>
      <Button {...args} size="lg">Великий</Button>
    </Stack>
  ),
};

export const Disabled = {
  render: (args) => (
    <Stack direction="row" wrap>
      <Button {...args} variant="primary" disabled>Primary</Button>
      <Button {...args} variant="secondary" disabled>Secondary</Button>
      <Button {...args} variant="danger" disabled>Danger</Button>
    </Stack>
  ),
};
