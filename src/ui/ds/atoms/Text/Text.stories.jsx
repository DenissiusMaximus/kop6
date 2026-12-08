import Stack from '../Stack/Stack.jsx';
import Text from './Text.jsx';

export default {
  title: 'Atoms/Text',
  component: Text,
  tags: ['autodocs'],
  args: { children: 'Текст абзацу', tone: 'default', size: 'md' },
  argTypes: {
    tone: { control: 'select', options: ['default', 'muted', 'danger'] },
    size: { control: 'select', options: ['sm', 'md', 'lg'] },
  },
};

export const Playground = {};

export const Variants = {
  render: () => (
    <Stack gap="sm">
      <Text>Звичайний текст</Text>
      <Text tone="muted">Приглушений текст</Text>
      <Text tone="danger">Текст помилки</Text>
      <Text size="sm">Малий розмір</Text>
      <Text size="lg">Великий розмір</Text>
    </Stack>
  ),
};
