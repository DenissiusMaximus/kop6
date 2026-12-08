import { useNavigate } from 'react-router';
import { ALL_CONTINENTS } from '../../core/countries/continents.js';
import { buildKpis } from '../../core/countries/kpi.js';
import { useContinentFilter } from '../../core/countries/useContinentFilter.js';
import { useCountries } from '../../core/countries/useCountries.js';
import { useCountrySort } from '../../core/countries/useCountrySort.js';
import { useFavoriteCountries } from '../../core/favorites/useFavoriteCountries.js';
import { filterFields } from '../../core/filters/fields.js';
import { useFiltersForm } from '../../core/filters/useFiltersForm.js';
import FilteredList from '../components/FilteredList/FilteredList.jsx';
import StatusMessage from '../components/StatusMessage/StatusMessage.jsx';
import Card from '../ds/molecules/Card/Card.jsx';
import FilterPanel from '../ds/organisms/FilterPanel/FilterPanel.jsx';
import CountriesChart from './CountriesChart/CountriesChart.jsx';
import CountriesTable from './CountriesTable/CountriesTable.jsx';
import FavoritesList from './FavoritesList/FavoritesList.jsx';
import KpiRow from './KpiRow/KpiRow.jsx';

const EMPTY_TEXT = 'Нічого не знайдено за фільтрами';

export default function DashboardPage() {
  const navigate = useNavigate();
  const { register, onReset } = useFiltersForm();
  const { countries, stats, sort, loading, error } = useCountries();
  const favorites = useFavoriteCountries();
  const { sorted, sortKey, direction, toggleSort } = useCountrySort(countries, sort);
  const { continent, setContinent, continents, filtered } = useContinentFilter(countries);
  const status = { loading, error, empty: countries.length === 0, emptyText: EMPTY_TEXT };

  return (
    <>
      <Card title="Фільтри">
        <FilterPanel fields={filterFields} register={register} onReset={onReset} resetLabel="Скинути фільтри" />
      </Card>
      <StatusMessage {...status}>
        <KpiRow items={buildKpis(stats)} />
      </StatusMessage>
      <StatusMessage {...status}>
        <CountriesChart />
      </StatusMessage>
      <Card title="Обране">
        <FavoritesList countries={favorites} />
      </Card>
      <Card title="Країни за континентом">
        <StatusMessage {...status}>
          <FilteredList
            items={filtered}
            categories={continents}
            category={continent}
            allValue={ALL_CONTINENTS}
            onCategoryChange={setContinent}
          />
        </StatusMessage>
      </Card>
      <Card title="Країни">
        <StatusMessage {...status}>
          <CountriesTable
            countries={sorted}
            sortKey={sortKey}
            direction={direction}
            onSort={toggleSort}
            onSelect={(iso) => navigate(`/country/${iso}`)}
          />
        </StatusMessage>
      </Card>
    </>
  );
}
