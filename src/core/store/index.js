import { configureStore } from '@reduxjs/toolkit';
import chartReducer from './chartSlice.js';
import countriesReducer from './countriesSlice.js';
import favoritesReducer from './favoritesSlice.js';
import filtersReducer from './filtersSlice.js';
import { loadState, saveState } from './persist.js';
import themeReducer from './themeSlice.js';

export const store = configureStore({
  reducer: {
    filters: filtersReducer,
    favorites: favoritesReducer,
    theme: themeReducer,
    chart: chartReducer,
    countries: countriesReducer,
  },
  preloadedState: loadState(),
});

store.subscribe(() => saveState(store.getState()));
