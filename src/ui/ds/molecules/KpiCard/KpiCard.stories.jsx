import Grid from '../../atoms/Grid/Grid.jsx';
import KpiCard from './KpiCard.jsx';

export default {
  title: 'Molecules/KpiCard',
  component: KpiCard,
  tags: ['autodocs'],
  args: { title: 'Усього випадків', value: '704 753 890', change: '+3.2%', tone: 'bad' },
  argTypes: { tone: { control: 'select', options: ['good', 'bad', 'neutral'] } },
};

export const Playground = {};

export const Tones = {
  render: () => (
    <Grid columns={3}>
      <KpiCard title="Одужало" value="675 619 811" change="+2.1%" tone="good" />
      <KpiCard title="Смерті" value="7 010 681" change="+0.8%" tone="bad" />
      <KpiCard title="Активні" value="22 123 398" change="0.0%" tone="neutral" />
    </Grid>
  ),
};
