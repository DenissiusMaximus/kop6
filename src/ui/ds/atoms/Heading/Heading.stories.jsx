import Stack from '../Stack/Stack.jsx';
import Heading from './Heading.jsx';

export default {
  title: 'Atoms/Heading',
  component: Heading,
  tags: ['autodocs'],
  args: { children: 'Заголовок', level: 2 },
  argTypes: { level: { control: 'select', options: [1, 2, 3] } },
};

export const Playground = {};

export const Levels = {
  render: () => (
    <Stack>
      <Heading level={1}>Рівень 1</Heading>
      <Heading level={2}>Рівень 2</Heading>
      <Heading level={3}>Рівень 3</Heading>
    </Stack>
  ),
};
