import { STRINGS } from '../../../strings';
import { HEAT_LEVELS } from '../../../utils/heatmap';

const LEVELS = Array.from({ length: HEAT_LEVELS + 1 }, (_, i) => i);

// Shades from none to the most; the numbers are in the cells, so the scale needs none.
export default function HeatLegend() {
  return (
    <p className="heat-legend" aria-hidden="true">
      <span>{STRINGS.heatLess}</span>
      {LEVELS.map((level) => (
        <i key={level} className="heat-swatch" data-level={level} />
      ))}
      <span>{STRINGS.heatMore}</span>
    </p>
  );
}
