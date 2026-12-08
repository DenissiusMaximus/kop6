import Badge from '../../atoms/Badge/Badge.jsx';
import Heading from '../../atoms/Heading/Heading.jsx';
import Stack from '../../atoms/Stack/Stack.jsx';
import Text from '../../atoms/Text/Text.jsx';
import Card from '../Card/Card.jsx';

const badgeTones = {
  good: 'success',
  bad: 'danger',
  neutral: 'neutral',
};

export default function KpiCard({ title, value, change, tone = 'neutral' }) {
  return (
    <Card>
      <Stack gap="sm" align="start">
        <Text tone="muted" size="sm">
          {title}
        </Text>
        <Heading level={2}>{value}</Heading>
        <Badge tone={badgeTones[tone]}>{change}</Badge>
      </Stack>
    </Card>
  );
}
