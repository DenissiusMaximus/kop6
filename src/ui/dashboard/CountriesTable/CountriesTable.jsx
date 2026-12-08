import { formatNumber } from '../../../core/utils/format.js';
import Thumbnail from '../../ds/atoms/Thumbnail/Thumbnail.jsx';
import DataTable from '../../ds/organisms/DataTable/DataTable.jsx';
import FavoriteButton from '../../components/FavoriteButton/FavoriteButton.jsx';

const columns = [
  { key: 'favorite', label: 'Обране', render: (country) => <FavoriteButton iso={country.iso} /> },
  { key: 'flag', label: 'Прапор', render: (country) => <Thumbnail src={country.flag} alt={country.name} /> },
  { key: 'name', label: 'Країна', sortable: true },
  { key: 'continent', label: 'Континент', sortable: true },
  { key: 'cases', label: 'Випадки', sortable: true, numeric: true, render: (country) => formatNumber(country.cases) },
  { key: 'recovered', label: 'Одужало', sortable: true, numeric: true, render: (country) => formatNumber(country.recovered) },
  { key: 'deaths', label: 'Смерті', sortable: true, numeric: true, render: (country) => formatNumber(country.deaths) },
  { key: 'population', label: 'Населення', sortable: true, numeric: true, render: (country) => formatNumber(country.population) },
];

export default function CountriesTable({ countries, sortKey, direction, onSort, onSelect }) {
  return (
    <DataTable
      columns={columns}
      rows={countries}
      getRowKey={(country) => country.iso}
      sortKey={sortKey}
      direction={direction}
      onSort={onSort}
      onRowClick={(country) => onSelect(country.iso)}
    />
  );
}
