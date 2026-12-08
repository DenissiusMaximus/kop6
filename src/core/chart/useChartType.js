import { useDispatch, useSelector } from 'react-redux';
import { setChartType } from '../store/chartSlice.js';
import { selectChartType } from '../store/selectors.js';

export function useChartType() {
  const dispatch = useDispatch();
  const type = useSelector(selectChartType);

  return { type, setType: (next) => dispatch(setChartType(next)) };
}
