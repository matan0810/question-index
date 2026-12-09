import Icon from '../../../components/ui/Icon';
import { useSettingsAddress } from '../../../hooks/useSettingsAddress';
import { STRINGS, reservedLine } from '../../../strings';

// The exams the plan leaves alone for a practice exam, and the way to change them.
export default function PlanReserved({ count }: { count: number }) {
  const { show } = useSettingsAddress();
  if (!count) return null;
  return (
    <p className="plan-reserved">
      <Icon name="lock" size={13} />
      <span>{reservedLine(count)} ·</span>
      <button type="button" className="plan-link" onClick={show}>
        {STRINGS.planChange}
      </button>
    </p>
  );
}
