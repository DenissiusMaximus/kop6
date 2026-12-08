import { useDispatch, useSelector } from 'react-redux';
import { toggleTheme } from '../store/themeSlice.js';
import { selectThemeMode } from '../store/selectors.js';

export function useTheme() {
  const dispatch = useDispatch();
  const theme = useSelector(selectThemeMode);

  return { theme, toggleTheme: () => dispatch(toggleTheme()) };
}
