import Stack from '../../atoms/Stack/Stack.jsx';
import Alert from './Alert.jsx';

export default {
  title: 'Molecules/Alert',
  component: Alert,
  tags: ['autodocs'],
  args: { children: 'Повідомлення', tone: 'info' },
  argTypes: { tone: { control: 'select', options: ['info', 'danger', 'success', 'warning'] } },
};

export const Playground = {};

export const Tones = {
  render: () => (
    <Stack>
      <Alert tone="info">Нічого не знайдено за фільтрами</Alert>
      <Alert tone="danger">Не вдалося завантажити дані</Alert>
      <Alert tone="success">Збережено</Alert>
      <Alert tone="warning">Дані можуть бути застарілими</Alert>
    </Stack>
  ),
};
