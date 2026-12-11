import { STRINGS, planHard } from '../../../strings';

interface Props {
  /** Today is a review day kept free. */
  off: boolean;
  hard: number;
  /** A simulation is under way. */
  simRunning: boolean;
  openHard: () => void;
  openSim: () => void;
}

// The last days: what the student marked hard, and one full exam in real time.
export default function PlanReview({ off, hard, simRunning, openHard, openSim }: Props) {
  return (
    <>
      <p className="plan-text">{off ? STRINGS.planReviewOff : STRINGS.planReviewBody}</p>
      <div className="plan-actions">
        {hard > 0 && (
          <button type="button" className="pill-button" onClick={openHard}>
            {planHard(hard)}
          </button>
        )}
        <button
          type="button"
          className={hard > 0 ? 'pill-button is-ghost' : 'pill-button'}
          onClick={openSim}
        >
          {simRunning ? STRINGS.simContinue : STRINGS.planSimStart}
        </button>
      </div>
    </>
  );
}
