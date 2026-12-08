import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { countriesUrl, fetchJson } from '../api/disease.js';
import { normalizeCountries } from '../countries/normalize.js';

export const fetchCountries = createAsyncThunk('countries/fetch', (sort) =>
  fetchJson(`${countriesUrl}?sort=${sort}`).then(normalizeCountries),
);

const countriesSlice = createSlice({
  name: 'countries',
  initialState: { items: [], status: 'idle', error: null },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchCountries.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(fetchCountries.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.items = action.payload;
      })
      .addCase(fetchCountries.rejected, (state, action) => {
        if (action.meta.aborted) return;
        state.status = 'failed';
        state.error = action.error.message;
      });
  },
});

export default countriesSlice.reducer;
