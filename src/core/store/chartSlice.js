import { createSlice } from '@reduxjs/toolkit';

const chartSlice = createSlice({
  name: 'chart',
  initialState: { type: 'line' },
  reducers: {
    setChartType(state, action) {
      state.type = action.payload;
    },
  },
});

export const { setChartType } = chartSlice.actions;
export default chartSlice.reducer;
