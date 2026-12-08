import { useSelector } from 'react-redux';
import { selectFavoriteCountries } from '../store/selectors.js';

export function useFavoriteCountries() {
  return useSelector(selectFavoriteCountries);
}
