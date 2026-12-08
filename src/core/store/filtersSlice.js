import { createSlice } from '@reduxjs/toolkit';
import { defaultFilters } from '../filters/defaults.js';

const filtersSlice = createSlice({
  name: 'filters',
  initialState: defaultFilters,
  reducers: {
    setFilters(state, action) {
      Object.assign(state, action.payload);
    },
    resetFilters() {
      return defaultFilters;
    },
  },
});

export const { setFilters, resetFilters } = filtersSlice.actions;
export default filtersSlice.reducer;
