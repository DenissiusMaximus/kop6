import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import Card from '../../molecules/Card/Card.jsx';

const charts = { line: LineChart, bar: BarChart, area: AreaChart };

const tick = { fontSize: 12, fill: 'var(--ds-muted)' };
const axisLine = { stroke: 'var(--ds-border)' };
const tooltipStyle = {
  backgroundColor: 'var(--ds-surface)',
  border: '1px solid var(--ds-border)',
  borderRadius: 'var(--radius-md)',
  color: 'var(--ds-fg)',
};

function formatTick(value) {
  return value.toLocaleString('uk-UA');
}

function renderSeries(type, item) {
  const color = `var(--ds-${item.color})`;
  const common = { key: item.key, dataKey: item.key, name: item.label, yAxisId: item.axis };

  if (type === 'bar') return <Bar {...common} fill={color} />;
  if (type === 'area') return <Area {...common} type="monotone" stroke={color} fill={color} fillOpacity={0.2} />;
  return <Line {...common} type="monotone" stroke={color} dot={false} />;
}

export default function ChartCard({ title, actions, type = 'line', data, xKey, series }) {
  const Chart = charts[type];

  return (
    <Card title={title} actions={actions}>
      <div className="h-chart">
        <ResponsiveContainer width="100%" height="100%">
          <Chart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--ds-border)" />
            <XAxis dataKey={xKey} tick={tick} axisLine={axisLine} tickLine={axisLine} />
            <YAxis yAxisId="left" tickFormatter={formatTick} width={90} tick={tick} axisLine={axisLine} tickLine={axisLine} />
            <YAxis
              yAxisId="right"
              orientation="right"
              tickFormatter={formatTick}
              width={70}
              tick={tick}
              axisLine={axisLine}
              tickLine={axisLine}
            />
            <Tooltip formatter={formatTick} contentStyle={tooltipStyle} />
            <Legend />
            {series.map((item) => renderSeries(type, item))}
          </Chart>
        </ResponsiveContainer>
      </div>
    </Card>
  );
}
