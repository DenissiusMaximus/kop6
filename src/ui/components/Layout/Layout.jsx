import { Link, Outlet } from 'react-router';
import { useThemeClass } from '../../../core/theme/useThemeClass.js';
import Button from '../../ds/atoms/Button/Button.jsx';
import Container from '../../ds/atoms/Container/Container.jsx';
import Stack from '../../ds/atoms/Stack/Stack.jsx';
import Header from '../../ds/organisms/Header/Header.jsx';
import ThemeToggle from '../ThemeToggle/ThemeToggle.jsx';

export default function Layout() {
  useThemeClass();

  return (
    <>
      <Header
        brand={
          <Button as={Link} to="/" variant="ghost" size="lg">
            Епідемстатистика COVID-19
          </Button>
        }
        actions={<ThemeToggle />}
      />
      <Container>
        <Stack gap="lg">
          <Outlet />
        </Stack>
      </Container>
    </>
  );
}
