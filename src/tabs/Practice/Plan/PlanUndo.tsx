import { useEffect } from 'react';
import { STRINGS } from '../../../strings';

/** How long the way back stays on the card after the plan is deleted. */
export const UNDO_MS = 10_000;

interface Props {
  undo: () => void;
  /** The time is up, or a new plan was built: the way back goes. */
  done: () => void;
}

// Deleting the plan asks nothing: it says so, and offers the way back for a few seconds.
export default function PlanUndo({ undo, done }: Props) {
  useEffect(() => {
    const timer = window.setTimeout(done, UNDO_MS);
    return () => window.clearTimeout(timer);
  }, [done]);
  return (
    <p className="plan-undo" role="status">
      <span>{STRINGS.planDeleted}</span>
      <button
        type="button"
        className="plan-link"
        onClick={() => {
          undo();
          done();
        }}
      >
        {STRINGS.planUndo}
      </button>
    </p>
  );
}
