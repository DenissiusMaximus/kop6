import { chartTypes, metricSeries } from '../../../core/chart/types.js';
import { useChartType } from '../../../core/chart/useChartType.js';
import { useTopCountries } from '../../../core/chart/useTopCountries.js';
import ChartCard from '../../ds/organisms/ChartCard/ChartCard.jsx';
import SegmentedControl from '../../ds/molecules/SegmentedControl/SegmentedControl.jsx';

export default function CountriesChart() {
  const { type, setType } = useChartType();
  const data = useTopCountries();

  return (
    <ChartCard
      title="Топ країн за випадками"
      type={type}
      data={data}
      xKey="name"
      series={metricSeries}
      actions={<SegmentedControl label="Тип графіка" options={chartTypes} value={type} onChange={setType} />}
    />
  );
}
