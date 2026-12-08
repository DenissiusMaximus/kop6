import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { useDispatch, useSelector } from 'react-redux';
import { useDebounce } from '../hooks/useDebounce.js';
import { selectFilters } from '../store/selectors.js';
import { resetFilters, setFilters } from '../store/filtersSlice.js';
import { defaultFilters } from './defaults.js';

export function useFiltersForm() {
  const dispatch = useDispatch();
  const filters = useSelector(selectFilters);
  const { register, watch, reset } = useForm({ defaultValues: filters });

  const draft = JSON.stringify(watch());
  const debouncedDraft = useDebounce(draft, 400);

  useEffect(() => {
    dispatch(setFilters(JSON.parse(debouncedDraft)));
  }, [debouncedDraft, dispatch]);

  function handleReset() {
    reset(defaultFilters);
    dispatch(resetFilters());
  }

  return { register, onReset: handleReset };
}
