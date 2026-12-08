import { Link, useLocation, useNavigate, useParams } from 'react-router';
import { buildFacts } from '../../core/country/facts.js';
import { useCountry } from '../../core/country/useCountry.js';
import { useCountryHistory } from '../../core/country/useCountryHistory.js';
import { useCounter } from '../../core/hooks/useCounter.js';
import { useDebounce } from '../../core/hooks/useDebounce.js';
import Button from '../ds/atoms/Button/Button.jsx';
import Heading from '../ds/atoms/Heading/Heading.jsx';
import Stack from '../ds/atoms/Stack/Stack.jsx';
import Text from '../ds/atoms/Text/Text.jsx';
import Thumbnail from '../ds/atoms/Thumbnail/Thumbnail.jsx';
import Card from '../ds/molecules/Card/Card.jsx';
import Counter from '../components/Counter/Counter.jsx';
import FavoriteButton from '../components/FavoriteButton/FavoriteButton.jsx';
import StatusMessage from '../components/StatusMessage/StatusMessage.jsx';
import CountryFacts from './CountryFacts/CountryFacts.jsx';
import HistoryChart from './HistoryChart/HistoryChart.jsx';

export default function CountryPage() {
  const { iso } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const days = useCounter(30, { min: 5, max: 365, step: 5 });
  const debouncedDays = useDebounce(days.value, 400);
  const { country, loading, error, notFound } = useCountry(iso);
  const history = useCountryHistory(iso, debouncedDays);

  function goBack() {
    navigate(location.key === 'default' ? '/' : -1);
  }

  if (notFound) {
    return (
      <Stack align="center" gap="md">
        <Heading level={2}>Країну не знайдено</Heading>
        <Text tone="muted">Код «{iso}» відсутній у базі disease.sh</Text>
        <Button as={Link} to="/" variant="secondary">
          До списку країн
        </Button>
      </Stack>
    );
  }

  return (
    <>
      <Stack direction="row">
        <Button variant="secondary" onClick={goBack}>
          ← Назад
        </Button>
      </Stack>
      <StatusMessage loading={loading} error={error}>
        {country && (
          <>
            <Stack direction="row" align="center">
              <Thumbnail src={country.flag} alt={country.name} size="lg" />
              <Heading level={1}>{country.name}</Heading>
              <FavoriteButton iso={country.iso} size="lg" />
            </Stack>
            <Card title="Показники">
              <CountryFacts facts={buildFacts(country)} />
            </Card>
          </>
        )}
      </StatusMessage>
      <Card title="Період графіка">
        <Counter
          label="Днів для графіка"
          value={days.value}
          onIncrement={days.increment}
          onDecrement={days.decrement}
          onReset={days.reset}
        />
      </Card>
      <StatusMessage
        loading={history.loading}
        error={history.error}
        empty={history.points.length === 0}
        emptyText="Історичних даних немає"
      >
        <HistoryChart points={history.points} />
      </StatusMessage>
    </>
  );
}
