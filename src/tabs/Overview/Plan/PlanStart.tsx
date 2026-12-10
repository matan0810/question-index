import Icon from '../../../components/ui/Icon';
import { STRINGS, planStartMeta, walkCount } from '../../../strings';

interface Props {
  /** How many questions today brings. */
  total: number;
  /** The step the walk goes on from: 0 for a day not started. */
  from: number;
  open: () => void;
}

// Today's questions one at a time, from where the student stopped today.
export default function PlanStart({ total, from, open }: Props) {
  return (
    <div className="plan-start">
      <button type="button" className="pill-button" onClick={open}>
        <Icon name="play" size={15} />
        {from > 0 ? STRINGS.planContinue : STRINGS.planStart}
      </button>
      <span className="plan-start-meta">
        {from > 0 ? walkCount(from + 1, total) : planStartMeta(total)}
      </span>
    </div>
  );
}
