import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  selectCountriesError,
  selectCountriesLoading,
  selectFilteredCountries,
  selectSort,
  selectStats,
} from '../store/selectors.js';
import { fetchCountries } from '../store/countriesSlice.js';

export function useCountries() {
  const dispatch = useDispatch();
  const sort = useSelector(selectSort);

  useEffect(() => {
    const request = dispatch(fetchCountries(sort));
    return () => request.abort();
  }, [dispatch, sort]);

  return {
    countries: useSelector(selectFilteredCountries),
    stats: useSelector(selectStats),
    sort,
    loading: useSelector(selectCountriesLoading),
    error: useSelector(selectCountriesError),
  };
}
