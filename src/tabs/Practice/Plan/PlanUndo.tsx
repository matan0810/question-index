import { useEffect } from 'react';
import { STRINGS } from '../../../strings';

/** How long the way back stays on the card after the plan is deleted. */
export const UNDO_MS = 10_000;

interface Props {
  message: string;
  undo: () => void;
  /** The time is up, or a new plan was built: the way back goes. Without it, it stays. */
  done?: () => void;
}

// A change asks nothing: it says what it did and offers the way back. A deleted plan's way
// back goes after a few seconds; a change's stays until the next one.
export default function PlanUndo({ message, undo, done }: Props) {
  useEffect(() => {
    if (!done) return;
    const timer = window.setTimeout(done, UNDO_MS);
    return () => window.clearTimeout(timer);
  }, [done]);
  return (
    <p className="plan-undo" role="status">
      <span>{message}</span>
      <button
        type="button"
        className="plan-link"
        onClick={() => {
          undo();
          done?.();
        }}
      >
        {STRINGS.planUndo}
      </button>
    </p>
  );
}
