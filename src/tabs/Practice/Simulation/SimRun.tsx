import PrintButton from '../../../components/ui/PrintButton';
import type { SimulationState } from '../../../hooks/useSimulation';
import { STRINGS } from '../../../strings';
import type { RunningSim } from '../../../utils/simulation';
import SimCancel from './SimCancel';
import SimClock from './SimClock';
import SimPaper from './SimPaper';

interface Props {
  sim: RunningSim;
  state: SimulationState;
  courseName: string;
}

// The exam in progress: the clock and the questions, nothing else. When the time is up the
// student may check or go on a little. Printed, it is a paper to sit away from the screen.
export default function SimRun({ sim, state, courseName }: Props) {
  return (
    <section className="sim sim-run print-sheet" aria-label={STRINGS.simTitle}>
      <p className="print-only paper-course">{courseName}</p>
      <h2 className="print-only">{STRINGS.simTitle}</h2>
      <SimClock startedAt={sim.startedAt} minutes={sim.minutes}>
        {(over) =>
          over &&
          !sim.overtime && (
            <div className="sim-time-up" role="alert">
              <b>{STRINGS.simTimeUp}</b>
              <button type="button" className="pill-button" onClick={state.finish}>
                {STRINGS.simToCheck}
              </button>
              <button type="button" className="pill-button is-ghost" onClick={state.goOn}>
                {STRINGS.simGoOn}
              </button>
            </div>
          )
        }
      </SimClock>
      <SimPaper parts={sim.parts} found={state.found} />
      <div className="sim-actions">
        <button type="button" className="pill-button sim-finish" onClick={state.finish}>
          {STRINGS.simFinish}
        </button>
        <PrintButton />
        <SimCancel cancel={state.cancel} />
      </div>
    </section>
  );
}
