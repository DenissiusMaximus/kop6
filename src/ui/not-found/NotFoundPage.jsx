import { Link } from 'react-router';
import Button from '../ds/atoms/Button/Button.jsx';
import Heading from '../ds/atoms/Heading/Heading.jsx';
import Stack from '../ds/atoms/Stack/Stack.jsx';

export default function NotFoundPage() {
  return (
    <Stack align="center" gap="md">
      <Heading level={1}>404</Heading>
      <Heading level={2}>Сторінку не знайдено</Heading>
      <Button as={Link} to="/" variant="secondary">
        На головну
      </Button>
    </Stack>
  );
}
