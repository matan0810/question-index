import Icon from '../../../components/ui/Icon';
import { STRINGS } from '../../../strings';

interface Props {
  value: number;
  /** The most the days to the exam allow, one day of study kept. */
  max: number;
  change: (days: number) => void;
}

// How many of the last days go to review, one less or one more at a time.
export default function PlanReviewDays({ value, max, change }: Props) {
  return (
    <div className="plan-review-days">
      <span id="plan-review-days">{STRINGS.planReviewDays}</span>
      <button
        type="button"
        className="plan-step"
        aria-label={STRINGS.planReviewFewer}
        disabled={value <= 0}
        onClick={() => change(value - 1)}
      >
        <Icon name="minus" size={16} />
      </button>
      <output aria-labelledby="plan-review-days">{Math.min(value, max)}</output>
      <button
        type="button"
        className="plan-step"
        aria-label={STRINGS.planReviewMore}
        disabled={value >= max}
        onClick={() => change(value + 1)}
      >
        <Icon name="plus" size={16} />
      </button>
    </div>
  );
}
