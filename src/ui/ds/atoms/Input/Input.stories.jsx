import Stack from '../Stack/Stack.jsx';
import Input from './Input.jsx';

export default {
  title: 'Atoms/Input',
  component: Input,
  tags: ['autodocs'],
  args: { placeholder: 'Введіть текст', invalid: false, disabled: false },
};

export const Playground = {};

export const States = {
  render: () => (
    <Stack>
      <Input placeholder="Звичайне поле" />
      <Input defaultValue="Заповнене поле" />
      <Input placeholder="Помилка" invalid />
      <Input placeholder="Вимкнене" disabled />
      <Input type="number" placeholder="Число" />
    </Stack>
  ),
};
