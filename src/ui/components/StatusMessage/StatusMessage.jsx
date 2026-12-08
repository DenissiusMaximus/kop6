import Alert from '../../ds/molecules/Alert/Alert.jsx';
import Spinner from '../../ds/atoms/Spinner/Spinner.jsx';
import Stack from '../../ds/atoms/Stack/Stack.jsx';
import Text from '../../ds/atoms/Text/Text.jsx';

export default function StatusMessage({ loading, error, empty, emptyText = 'Немає даних', children }) {
  if (loading) {
    return (
      <Stack align="center" gap="sm">
        <Spinner />
        <Text tone="muted" size="sm">
          Завантаження…
        </Text>
      </Stack>
    );
  }
  if (error) return <Alert tone="danger">Не вдалося завантажити дані: {error}</Alert>;
  if (empty) return <Alert tone="info">{emptyText}</Alert>;
  return children;
}
