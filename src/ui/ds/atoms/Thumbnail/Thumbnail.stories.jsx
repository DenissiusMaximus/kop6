import Stack from '../Stack/Stack.jsx';
import Thumbnail from './Thumbnail.jsx';

const src = 'https://disease.sh/assets/img/flags/ua.png';

export default {
  title: 'Atoms/Thumbnail',
  component: Thumbnail,
  tags: ['autodocs'],
  args: { src, alt: 'Прапор', size: 'sm' },
  argTypes: { size: { control: 'select', options: ['sm', 'lg'] } },
};

export const Playground = {};

export const Sizes = {
  render: () => (
    <Stack direction="row" align="center">
      <Thumbnail src={src} size="sm" />
      <Thumbnail src={src} size="lg" />
    </Stack>
  ),
};
