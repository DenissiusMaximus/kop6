import Container from '../../atoms/Container/Container.jsx';
import Stack from '../../atoms/Stack/Stack.jsx';

export default function Header({ brand, actions }) {
  return (
    <header className="border-b border-border bg-surface">
      <Container className="py-md">
        <Stack direction="row" align="center" justify="between">
          {brand}
          {actions}
        </Stack>
      </Container>
    </header>
  );
}
