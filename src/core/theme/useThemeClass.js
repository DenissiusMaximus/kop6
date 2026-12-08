import { useEffect } from 'react';
import { useTheme } from './useTheme.js';

export function useThemeClass() {
  const { theme } = useTheme();

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
  }, [theme]);
}
