import { chartTypes, metricSeries } from '../../../core/chart/types.js';
import { useChartType } from '../../../core/chart/useChartType.js';
import SegmentedControl from '../../ds/molecules/SegmentedControl/SegmentedControl.jsx';
import ChartCard from '../../ds/organisms/ChartCard/ChartCard.jsx';

export default function HistoryChart({ points }) {
  const { type, setType } = useChartType();

  return (
    <ChartCard
      title="Динаміка по днях"
      type={type}
      data={points}
      xKey="date"
      series={metricSeries}
      actions={<SegmentedControl label="Тип графіка" options={chartTypes} value={type} onChange={setType} />}
    />
  );
}
