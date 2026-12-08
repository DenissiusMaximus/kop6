import { createSelector } from '@reduxjs/toolkit';
import { filterCountries, sumCountries } from '../countries/filters.js';

const TOP_COUNTRIES = 8;

export const selectFilters = (state) => state.filters;
export const selectSort = (state) => state.filters.sort;

export const selectCountryItems = (state) => state.countries.items;
export const selectCountriesError = (state) => state.countries.error;
export const selectCountriesLoading = (state) =>
  state.countries.status === 'idle' || state.countries.status === 'loading';

export const selectFilteredCountries = createSelector(
  [selectCountryItems, selectFilters],
  (items, filters) => filterCountries(items, filters),
);

export const selectStats = createSelector([selectFilteredCountries], (countries) => sumCountries(countries));

export const selectTopCountries = createSelector([selectFilteredCountries], (countries) =>
  [...countries]
    .sort((a, b) => b.cases - a.cases)
    .slice(0, TOP_COUNTRIES)
    .map(({ name, cases, recovered, deaths }) => ({ name, cases, recovered, deaths })),
);

export const selectFavoriteIds = (state) => state.favorites;
export const selectIsFavorite = (state, iso) => state.favorites.includes(iso);

export const selectFavoriteCountries = createSelector(
  [selectCountryItems, selectFavoriteIds],
  (items, ids) => items.filter((country) => ids.includes(country.iso)),
);

export const selectThemeMode = (state) => state.theme.mode;
export const selectChartType = (state) => state.chart.type;
