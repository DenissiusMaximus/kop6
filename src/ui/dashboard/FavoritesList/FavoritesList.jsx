import { Link } from 'react-router';
import Button from '../../ds/atoms/Button/Button.jsx';
import Stack from '../../ds/atoms/Stack/Stack.jsx';
import Text from '../../ds/atoms/Text/Text.jsx';
import Thumbnail from '../../ds/atoms/Thumbnail/Thumbnail.jsx';
import Card from '../../ds/molecules/Card/Card.jsx';
import FavoriteButton from '../../components/FavoriteButton/FavoriteButton.jsx';

export default function FavoritesList({ countries }) {
  if (countries.length === 0) {
    return (
      <Text tone="muted" size="sm">
        Ще нічого не додано. Натисніть ☆ у таблиці.
      </Text>
    );
  }

  return (
    <Stack as="ul" direction="row" wrap gap="sm">
      {countries.map((country) => (
        <li key={country.iso}>
          <Card padding="sm">
            <Stack direction="row" align="center" gap="sm">
              <Thumbnail src={country.flag} />
              <Button as={Link} to={`/country/${country.iso}`} variant="ghost" size="sm">
                {country.name}
              </Button>
              <FavoriteButton iso={country.iso} />
            </Stack>
          </Card>
        </li>
      ))}
    </Stack>
  );
}
