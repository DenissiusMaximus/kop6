import { formatNumber } from '../../../core/utils/format.js';
import Stack from '../../ds/atoms/Stack/Stack.jsx';
import Select from '../../ds/atoms/Select/Select.jsx';
import Text from '../../ds/atoms/Text/Text.jsx';

export default function FilteredList({ items, categories, category, allValue, onCategoryChange }) {
  const options = [{ value: allValue, label: 'Усі континенти' }, ...categories.map((name) => ({ value: name, label: name }))];

  return (
    <Stack>
      <Select options={options} value={category} onChange={(event) => onCategoryChange(event.target.value)} />
      <Stack as="ul" gap="xs" className="max-h-list overflow-auto">
        {items.map((item) => (
          <Stack as="li" key={item.iso} direction="row" justify="between">
            <Text size="sm">{item.name}</Text>
            <Text tone="muted" size="sm">
              {item.continent} · {formatNumber(item.cases)}
            </Text>
          </Stack>
        ))}
      </Stack>
    </Stack>
  );
}
