import Grid from '../atoms/Grid/Grid.jsx';
import Heading from '../atoms/Heading/Heading.jsx';
import Stack from '../atoms/Stack/Stack.jsx';
import Text from '../atoms/Text/Text.jsx';
import Card from '../molecules/Card/Card.jsx';

const semanticColors = [
  'canvas',
  'surface',
  'surface-muted',
  'border',
  'fg',
  'muted',
  'primary',
  'primary-hover',
  'primary-soft',
  'on-primary',
  'danger',
  'danger-soft',
  'success',
  'success-soft',
  'warning',
  'warning-soft',
];

const paletteColors = [
  'slate-50',
  'slate-100',
  'slate-200',
  'slate-400',
  'slate-500',
  'slate-700',
  'slate-800',
  'slate-900',
  'slate-950',
  'blue-100',
  'blue-300',
  'blue-400',
  'blue-600',
  'blue-700',
  'blue-900',
  'green-100',
  'green-400',
  'green-700',
  'green-900',
  'red-100',
  'red-400',
  'red-600',
  'red-900',
  'amber-100',
  'amber-400',
  'amber-600',
  'amber-900',
];

function Swatch({ name, variable }) {
  return (
    <Stack direction="row" align="center" gap="sm">
      <span className="size-xl shrink-0 rounded-md border border-border" style={{ backgroundColor: `var(${variable})` }} />
      <Text size="sm">{name}</Text>
    </Stack>
  );
}

export default {
  title: 'Tokens/Overview',
  parameters: { layout: 'fullscreen' },
};

export const Colors = {
  render: () => (
    <Stack gap="lg">
      <Card title="Семантичні кольори (перемикаються темою)">
        <Grid columns={4}>
          {semanticColors.map((name) => (
            <Swatch key={name} name={name} variable={`--ds-${name}`} />
          ))}
        </Grid>
      </Card>
      <Card title="Палітра">
        <Grid columns={4}>
          {paletteColors.map((name) => (
            <Swatch key={name} name={name} variable={`--ds-palette-${name}`} />
          ))}
        </Grid>
      </Card>
    </Stack>
  ),
};

export const Typography = {
  render: () => (
    <Card title="Типографіка">
      <Stack>
        <Heading level={1}>Heading 1 / text-3xl</Heading>
        <Heading level={2}>Heading 2 / text-2xl</Heading>
        <Heading level={3}>Heading 3 / text-lg</Heading>
        <Text size="lg">Text lg</Text>
        <Text>Text md / text-base</Text>
        <Text size="sm" tone="muted">
          Text sm / text-sm
        </Text>
      </Stack>
    </Card>
  ),
};

export const Spacing = {
  render: () => (
    <Card title="Відступи">
      <Stack>
        {['xs', 'sm', 'md', 'lg', 'xl', '2xl'].map((name) => (
          <Stack key={name} direction="row" align="center">
            <Text size="sm" className="w-2xl">
              {name}
            </Text>
            <span className="h-md rounded-sm bg-primary" style={{ width: `var(--spacing-${name})` }} />
          </Stack>
        ))}
      </Stack>
    </Card>
  ),
};

export const RadiiAndShadows = {
  render: () => (
    <Card title="Радіуси і тіні">
      <Grid columns={4}>
        {['sm', 'md', 'lg', 'full'].map((name) => (
          <span key={name} className="size-2xl border border-border bg-surface-muted" style={{ borderRadius: `var(--radius-${name})` }} />
        ))}
        {['sm', 'md'].map((name) => (
          <span key={name} className="size-2xl rounded-md bg-surface" style={{ boxShadow: `var(--shadow-${name})` }} />
        ))}
      </Grid>
    </Card>
  ),
};
