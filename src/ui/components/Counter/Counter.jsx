import Button from '../../ds/atoms/Button/Button.jsx';
import Heading from '../../ds/atoms/Heading/Heading.jsx';
import Stack from '../../ds/atoms/Stack/Stack.jsx';
import Text from '../../ds/atoms/Text/Text.jsx';

export default function Counter({ label, value, onIncrement, onDecrement, onReset }) {
  return (
    <Stack gap="sm" align="start">
      <Text tone="muted" size="sm">
        {label}
      </Text>
      <Heading level={1}>{value}</Heading>
      <Stack direction="row" gap="sm">
        <Button variant="secondary" onClick={onDecrement}>
          −
        </Button>
        <Button variant="secondary" onClick={onIncrement}>
          +
        </Button>
        <Button variant="ghost" onClick={onReset}>
          Скинути
        </Button>
      </Stack>
    </Stack>
  );
}
