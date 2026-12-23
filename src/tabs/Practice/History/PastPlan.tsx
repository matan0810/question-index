import { STRINGS, historyPlanName, planTopicsDone } from '../../../strings';
import type { PastPlan as Past } from '../../../utils/history';
import HistoryDelete from './HistoryDelete';

interface Props {
  plan: Past;
  /** When it ran. */
  dates: string;
  topicName: (topic: string) => string;
  remove: () => void;
}

// A past plan: which of its topics were finished, and which were left.
export default function PastPlan({ plan, dates, topicName, remove }: Props) {
  const done = new Set(plan.finished);
  const lists = [
    { title: STRINGS.historyFinished, topics: plan.topics.filter((t) => done.has(t)) },
    { title: STRINGS.historyLeft, topics: plan.topics.filter((t) => !done.has(t)) },
  ];
  return (
    <section className="practice-card" aria-labelledby="past-title">
      <h2 id="past-title">{historyPlanName(plan.exam)}</h2>
      <p className="sim-intro">
        {[dates, planTopicsDone(done.size, plan.topics.length)].filter(Boolean).join(' · ')}
      </p>
      {lists.map(
        ({ title, topics }) =>
          topics.length > 0 && (
            <div key={title} className="history-topics">
              <h3>{title}</h3>
              <ul>
                {topics.map((t) => (
                  <li key={t}>{topicName(t)}</li>
                ))}
              </ul>
            </div>
          ),
      )}
      <HistoryDelete remove={remove} />
    </section>
  );
}
