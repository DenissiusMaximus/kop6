import Button from '../../atoms/Button/Button.jsx';
import Header from './Header.jsx';

export default {
  title: 'Organisms/Header',
  component: Header,
  tags: ['autodocs'],
  args: {
    brand: (
      <Button variant="ghost" size="lg">
        Назва застосунку
      </Button>
    ),
    actions: (
      <Button variant="secondary" size="sm">
        Дія
      </Button>
    ),
  },
};

export const Default = {};

export const BrandOnly = { args: { actions: undefined } };
