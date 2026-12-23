import type { HistoryState } from '../../../hooks/useHistory';
import { MIX } from '../../../hooks/useSimulation';
import {
  STRINGS,
  historyDate,
  historyDates,
  historyShare,
  historySimHint,
  historyPlanName,
  planTopicsDone,
  shortDate,
} from '../../../strings';
import { dayOf } from '../../../utils/days';
import { planId, simId, type PastPlan as Past } from '../../../utils/history';
import type { Found } from '../../../utils/questionSearch';
import { examName } from '../../../utils/sessions';
import { simKeys, simScore, type RunningSim } from '../../../utils/simulation';
import PracticeBack from '../PracticeBack';
import HistoryRow from './HistoryRow';
import PastPlan from './PastPlan';
import PastSim from './PastSim';
import ScoreChart from './ScoreChart';

interface Props {
  state: HistoryState;
  /** The entry open, by its id; any other text shows the list. */
  at: string;
  open: (id: string) => void;
  found: (key: string) => Found | null;
  topicName: (topic: string) => string;
  /** To Practice's home. */
  back: () => void;
}

// The history: every simulation finished, with the grades over time, and every past plan;
// each opens on its own address.
export default function History({ state, at, open, found, topicName, back }: Props) {
  const { sims, plans } = state.history;
  const list = () => open('1');
  const removeEntry = (id: string) => () => {
    state.remove(id);
    // The last one gone, there is no history to go back to.
    if (sims.length + plans.length > 1) list();
    else back();
  };
  const day = (time: number) => dayOf(new Date(time));
  const simName = (sim: RunningSim) => {
    const exam = simKeys(sim.parts).flatMap((k) => found(k)?.exam ?? [])[0];
    return sim.source === MIX || !exam ? STRINGS.simMix : examName(exam);
  };
  const planDates = (plan: Past) => plan.since && historyDates(plan.since, day(plan.endedAt));

  const sim = sims.find((s) => simId(s) === at);
  const plan = plans.find((p) => planId(p) === at);
  if (sim || plan)
    return (
      <div className="practice">
        <PracticeBack back={list} label={STRINGS.historyBack} />
        {sim && (
          <PastSim
            sim={sim}
            title={`${simName(sim)} · ${historyDate(day(sim.startedAt))}`}
            found={found}
            topicName={topicName}
            remove={removeEntry(at)}
          />
        )}
        {plan && (
          <PastPlan
            plan={plan}
            dates={planDates(plan)}
            topicName={topicName}
            remove={removeEntry(at)}
          />
        )}
      </div>
    );

  const graded = sims.map((s) => ({
    id: simId(s),
    score: simScore(s.parts, s.results),
    date: shortDate(day(s.startedAt)),
  }));
  return (
    <div className="practice">
      <PracticeBack back={back} />
      {sims.length > 0 && (
        <section className="practice-card" aria-labelledby="history-sims">
          <h2 id="history-sims">{STRINGS.historySims}</h2>
          <ScoreChart scores={[...graded].reverse()} />
          <ul className="history-list">
            {sims.map((s, i) => (
              <HistoryRow
                key={simId(s)}
                icon="exams"
                title={simName(s)}
                hint={historySimHint(day(s.startedAt), (s.endedAt - s.startedAt) / 1000)}
                value={String(graded[i]?.score ?? 0)}
                onClick={() => open(simId(s))}
              />
            ))}
          </ul>
        </section>
      )}
      {plans.length > 0 && (
        <section className="practice-card" aria-labelledby="history-plans">
          <h2 id="history-plans">{STRINGS.historyPlans}</h2>
          <ul className="history-list">
            {plans.map((p) => (
              <HistoryRow
                key={planId(p)}
                icon="calendar"
                title={historyPlanName(p.exam)}
                hint={planTopicsDone(p.finished.length, p.topics.length)}
                value={historyShare(p.finished.length, p.topics.length)}
                onClick={() => open(planId(p))}
              />
            ))}
          </ul>
        </section>
      )}
      {!sims.length && !plans.length && <p className="empty-state">{STRINGS.historyEmpty}</p>}
    </div>
  );
}
