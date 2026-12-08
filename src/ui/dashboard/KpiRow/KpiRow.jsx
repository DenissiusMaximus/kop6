import Grid from '../../ds/atoms/Grid/Grid.jsx';
import KpiCard from '../../ds/molecules/KpiCard/KpiCard.jsx';

export default function KpiRow({ items }) {
  return (
    <Grid columns={4}>
      {items.map((item) => (
        <KpiCard key={item.id} title={item.title} value={item.value} change={item.change} tone={item.tone} />
      ))}
    </Grid>
  );
}
