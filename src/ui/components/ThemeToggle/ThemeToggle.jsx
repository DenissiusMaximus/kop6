import { useTheme } from '../../../core/theme/useTheme.js';
import Button from '../../ds/atoms/Button/Button.jsx';

export default function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();

  return (
    <Button variant="secondary" size="sm" onClick={toggleTheme}>
      {theme === 'dark' ? '☀ Світла тема' : '☾ Темна тема'}
    </Button>
  );
}
