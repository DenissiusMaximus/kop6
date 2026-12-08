import Badge from '../Badge/Badge.jsx';
import Container from './Container.jsx';

export default {
  title: 'Atoms/Container',
  component: Container,
  tags: ['autodocs'],
  render: (args) => (
    <Container {...args}>
      <Badge tone="primary">Вміст обмежений за шириною токена page</Badge>
    </Container>
  ),
};

export const Default = {};
