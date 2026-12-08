import { useDispatch, useSelector } from 'react-redux';
import { toggleFavorite } from '../store/favoritesSlice.js';
import { selectIsFavorite } from '../store/selectors.js';

export function useFavorite(iso) {
  const dispatch = useDispatch();
  const isFavorite = useSelector((state) => selectIsFavorite(state, iso));

  return { isFavorite, toggle: () => dispatch(toggleFavorite(iso)) };
}
