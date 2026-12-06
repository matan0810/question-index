import InsightCard from '../../components/ui/InsightCard';
import { STRINGS, changesShort } from '../../strings';
import { MIN_EXAMS_PER_PERIOD } from '../../utils/insights';

interface Props {
  /** Where the course's recent years start. */
  from: number;
  /** Shows every year again; null when the years are not narrowed or that would not help. */
  widen: (() => void) | null;
}

// In place of what changed, when the years in view leave too few exams on a side: say why,
// rather than leave the student to wonder where the card went.
export default function ChangesUnavailable({ from, widen }: Props) {
  return (
    <InsightCard icon="trendUp" tone="var(--later)" title={STRINGS.changesTitle}>
      <p className="changes-short">
        {changesShort(from, MIN_EXAMS_PER_PERIOD, widen !== null)}{' '}
        {widen && (
          <button type="button" className="text-button" onClick={widen}>
            {STRINGS.changesWiden}
          </button>
        )}
      </p>
    </InsightCard>
  );
}
