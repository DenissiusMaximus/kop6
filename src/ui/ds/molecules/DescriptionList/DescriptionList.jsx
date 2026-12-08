import Grid from '../../atoms/Grid/Grid.jsx';
import Text from '../../atoms/Text/Text.jsx';

export default function DescriptionList({ items, columns = 3 }) {
  return (
    <Grid columns={columns}>
      {items.map((item) => (
        <dl key={item.label}>
          <Text as="dt" tone="muted" size="sm">
            {item.label}
          </Text>
          <Text as="dd" size="lg">
            {item.value}
          </Text>
        </dl>
      ))}
    </Grid>
  );
}
