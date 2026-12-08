import { useFavorite } from '../../../core/favorites/useFavorite.js';
import Button from '../../ds/atoms/Button/Button.jsx';

export default function FavoriteButton({ iso, size = 'sm' }) {
  const { isFavorite, toggle } = useFavorite(iso);
  const label = isFavorite ? 'Прибрати з обраного' : 'Додати в обране';

  function handleClick(event) {
    event.stopPropagation();
    toggle();
  }

  return (
    <Button
      variant={isFavorite ? 'warning' : 'subtle'}
      size={size}
      aria-pressed={isFavorite}
      aria-label={label}
      title={label}
      onClick={handleClick}
    >
      {isFavorite ? '★' : '☆'}
    </Button>
  );
}
