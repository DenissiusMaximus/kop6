import Stack from '../Stack/Stack.jsx';
import Badge from './Badge.jsx';

export default {
  title: 'Atoms/Badge',
  component: Badge,
  tags: ['autodocs'],
  args: { children: 'Бейдж', tone: 'neutral' },
  argTypes: { tone: { control: 'select', options: ['neutral', 'primary', 'success', 'danger', 'warning'] } },
};

export const Playground = {};

export const Tones = {
  render: () => (
    <Stack direction="row" wrap>
      <Badge tone="neutral">Neutral</Badge>
      <Badge tone="primary">Primary</Badge>
      <Badge tone="success">+3.2%</Badge>
      <Badge tone="danger">-1.5%</Badge>
      <Badge tone="warning">Увага</Badge>
    </Stack>
  ),
};
