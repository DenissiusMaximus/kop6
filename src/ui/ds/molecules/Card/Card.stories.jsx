import Button from '../../atoms/Button/Button.jsx';
import Text from '../../atoms/Text/Text.jsx';
import Card from './Card.jsx';

export default {
  title: 'Molecules/Card',
  component: Card,
  tags: ['autodocs'],
  args: { title: 'Заголовок картки', padding: 'md' },
  argTypes: { padding: { control: 'select', options: ['sm', 'md'] } },
  render: (args) => (
    <Card {...args}>
      <Text>Вміст картки</Text>
    </Card>
  ),
};

export const Default = {};

export const WithActions = {
  args: {
    actions: (
      <Button size="sm" variant="secondary">
        Дія
      </Button>
    ),
  },
};

export const Compact = { args: { padding: 'sm', title: undefined } };
