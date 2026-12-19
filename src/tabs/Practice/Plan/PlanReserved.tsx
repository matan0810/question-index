import Icon from '../../../components/ui/Icon';
import { useSettingsAddress } from '../../../hooks/useSettingsAddress';
import { STRINGS, reservedLine } from '../../../strings';

// The exams the plan leaves alone for a practice exam, and, before there is a plan (whose menu
// has it otherwise), the way to change them.
export default function PlanReserved({ count, change }: { count: number; change: boolean }) {
  const { showSection } = useSettingsAddress();
  if (!count) return null;
  return (
    <p className="plan-reserved">
      <Icon name="lock" size={13} />
      <span>
        {reservedLine(count)}
        {change && ' ·'}
      </span>
      {change && (
        <button type="button" className="plan-link" onClick={() => showSection('reserved')}>
          {STRINGS.planChange}
        </button>
      )}
    </p>
  );
}
