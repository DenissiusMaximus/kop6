import Badge from '../Badge/Badge.jsx';
import Grid from './Grid.jsx';

export default {
  title: 'Atoms/Grid',
  component: Grid,
  tags: ['autodocs'],
  args: { columns: 3, gap: 'md' },
  argTypes: {
    columns: { control: 'select', options: [1, 2, 3, 4, 5] },
    gap: { control: 'select', options: ['sm', 'md', 'lg'] },
  },
  render: (args) => (
    <Grid {...args}>
      {['Один', 'Два', 'Три', 'Чотири', 'П’ять', 'Шість'].map((name) => (
        <Badge key={name} tone="primary">
          {name}
        </Badge>
      ))}
    </Grid>
  ),
};

export const Playground = {};

export const FourColumns = { args: { columns: 4 } };
