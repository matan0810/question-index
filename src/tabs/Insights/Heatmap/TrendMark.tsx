import Icon from '../../../components/ui/Icon';
import { STRINGS, heatTrendTitle } from '../../../strings';
import type { TopicTrend } from '../../../utils/insights';

interface Props {
  trend: TopicTrend;
  periods: { recent: number; earlier: number };
}

// A small "rising" or "falling" beside a topic; hovering it gives the numbers.
export default function TrendMark({ trend, periods }: Props) {
  if (!trend.trend) return null;
  const up = trend.trend === 'up';
  return (
    <span
      className={up ? 'trend-mark is-up' : 'trend-mark is-down'}
      title={heatTrendTitle(trend.recent, periods.recent, trend.earlier, periods.earlier)}
    >
      <Icon name={up ? 'trendUp' : 'trendDown'} size={13} />
      {up ? STRINGS.heatUp : STRINGS.heatDown}
    </span>
  );
}
