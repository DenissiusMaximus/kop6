import { useSelector } from 'react-redux';
import { selectTopCountries } from '../store/selectors.js';

export function useTopCountries() {
  return useSelector(selectTopCountries);
}
