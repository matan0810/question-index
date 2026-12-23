import QuestionBody from '../../../components/question/QuestionBody';
import Icon from '../../../components/ui/Icon';
import { SIM_RESULT_NAME, STRINGS, simScoreText, simTook } from '../../../strings';
import type { Found } from '../../../utils/questionSearch';
import { simKeys, simScore, type RunningSim } from '../../../utils/simulation';
import { askedLayout } from '../../../utils/wording';
import HistoryDelete from './HistoryDelete';

interface Props {
  sim: RunningSim;
  /** Which exam it was and when. */
  title: string;
  found: (key: string) => Found | null;
  topicName: (topic: string) => string;
  remove: () => void;
}

// A finished simulation: its grade, and how each question went, with its text on request. A
// question the course no longer has is left out; the grade stays what it was.
export default function PastSim({ sim, title, found, topicName, remove }: Props) {
  const questions = simKeys(sim.parts).flatMap((key) => found(key) ?? []);
  return (
    <section className="practice-card" aria-labelledby="past-title">
      <h2 id="past-title">{title}</h2>
      <p className="sim-score">
        <b>{simScoreText(simScore(sim.parts, sim.results))}</b>
        <span>{simTook(Math.max(0, Math.round((sim.endedAt - sim.startedAt) / 1000)))}</span>
      </p>
      <ol className="history-questions">
        {questions.map(({ key, question }, i) => {
          const result = sim.results[key] ?? 'none';
          return (
            <li key={key}>
              <details>
                <summary>
                  <span className="history-number">{i + 1}</span>
                  <b>{topicName(question.topic)}</b>
                  <span className={`history-result is-${result}`}>{SIM_RESULT_NAME[result]}</span>
                  <Icon name="chevronDown" size={16} />
                </summary>
                <div className="history-question">
                  <QuestionBody layout={askedLayout(question)} />
                </div>
              </details>
            </li>
          );
        })}
      </ol>
      {!questions.length && <p className="sim-intro">{STRINGS.historyGone}</p>}
      <HistoryDelete remove={remove} />
    </section>
  );
}
