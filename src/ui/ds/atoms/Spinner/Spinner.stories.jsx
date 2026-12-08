import Stack from '../Stack/Stack.jsx';
import Spinner from './Spinner.jsx';

export default {
  title: 'Atoms/Spinner',
  component: Spinner,
  tags: ['autodocs'],
  args: { size: 'md' },
  argTypes: { size: { control: 'select', options: ['sm', 'md', 'lg'] } },
};

export const Playground = {};

export const Sizes = {
  render: () => (
    <Stack direction="row" align="center">
      <Spinner size="sm" />
      <Spinner size="md" />
      <Spinner size="lg" />
    </Stack>
  ),
};
