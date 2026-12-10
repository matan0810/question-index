import type { SimulationState } from '../../../hooks/useSimulation';
import { STRINGS, simQuestionResult, simScoreText, simTook } from '../../../strings';
import { simKeys, simScore, type RunningSim, type SimResult } from '../../../utils/simulation';
import SimCancel from './SimCancel';
import SimPaper from './SimPaper';

export interface PlanLink {
  /** Today's topics, when the plan is studying; else null. */
  today: readonly string[] | null;
  add: (topic: string) => void;
}

interface Props {
  sim: RunningSim;
  state: SimulationState;
  topicName: (topic: string) => string;
  goToTopic: (topic: string) => void;
  plan: PlanLink;
}

const RESULTS: [SimResult, string][] = [
  ['full', STRINGS.simFull],
  ['part', STRINGS.simPartly],
  ['none', STRINGS.simNone],
];

// After the exam: the student says how each question went, sees the grade it comes to and
// the topics to go back to, and closes it, which marks the questions.
export default function SimCheck({ sim, state, topicName, goToTopic, plan }: Props) {
  const keys = simKeys(sim.parts);
  const took = Math.max(0, Math.round((sim.endedAt - sim.startedAt) / 1000));
  const weak = [
    ...new Set(
      keys.flatMap((k) => {
        const r = sim.results[k];
        const topic = state.found(k)?.question.topic;
        return r && r !== 'full' && topic ? [topic] : [];
      }),
    ),
  ];
  return (
    <section className="sim sim-check" aria-labelledby="sim-check-title">
      <header className="sim-check-head">
        <h2 id="sim-check-title">{STRINGS.simCheckTitle}</h2>
        <p className="sim-score">
          <b>{simScoreText(simScore(sim.parts, sim.results))}</b>
          <span>{simTook(took)}</span>
        </p>
        <p className="sim-intro">{STRINGS.simCheckIntro}</p>
      </header>
      <SimPaper
        parts={sim.parts}
        found={state.found}
        under={(slot, number, f) => (
          <div className="sim-result">
            <span className="sim-result-topic">{topicName(f.question.topic)}</span>
            <div role="group" aria-label={simQuestionResult(String(number))} className="plan-chips">
              {RESULTS.map(([result, label]) => (
                <button
                  key={result}
                  type="button"
                  className="plan-chip"
                  aria-pressed={sim.results[slot.key] === result}
                  onClick={() => state.grade(slot.key, result)}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>
        )}
      />
      {weak.length > 0 && (
        <div className="sim-weak">
          <h3>{STRINGS.simWeak}</h3>
          <ul>
            {weak.map((t) => (
              <li key={t}>
                <button type="button" className="plan-link" onClick={() => goToTopic(t)}>
                  {topicName(t)}
                </button>
                {plan.today && (
                  <button
                    type="button"
                    className="plan-link"
                    disabled={plan.today.includes(t)}
                    onClick={() => plan.add(t)}
                  >
                    {plan.today.includes(t) ? STRINGS.simAdded : STRINGS.simAddToday}
                  </button>
                )}
              </li>
            ))}
          </ul>
        </div>
      )}
      <p className="sim-intro">{STRINGS.simCloseHint}</p>
      <div className="sim-actions">
        <button type="button" className="pill-button" onClick={state.close}>
          {STRINGS.simClose}
        </button>
        <button type="button" className="pill-button is-ghost" onClick={state.resume}>
          {STRINGS.simResume}
        </button>
        <SimCancel cancel={state.cancel} />
      </div>
    </section>
  );
}
