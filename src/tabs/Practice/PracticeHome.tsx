import StartHere, { type StartHereProps } from '../../components/layout/CourseHero/StartHere';
import { STRINGS, planHard } from '../../strings';
import PlanCard, { type PlanCardProps } from './Plan';
import TopicPick from './TopicPick';

interface Props {
  plan: PlanCardProps;
  /** Where to start, here when the header has no room for it. */
  start: StartHereProps | null;
  /** The topics with questions to practise, in syllabus order. */
  topics: readonly string[];
  hard: number;
  simRunning: boolean;
  openTopic: (topic: string) => void;
  openHard: () => void;
  /** A quiz of the hard ones, in real time; null when none can be given now. */
  shortHard: (() => void) | null;
  openSim: () => void;
  /** A quiz's start; null when none can be given now. */
  openQuiz: (() => void) | null;
}

// Practice with nothing open: the study plan on top (set up, or today's practice), then any
// topic of the student's choice, the questions marked hard, and a simulation.
export default function PracticeHome(props: Props) {
  const {
    plan,
    start,
    topics,
    hard,
    simRunning,
    openTopic,
    openHard,
    shortHard,
    openSim,
    openQuiz,
  } = props;
  const { state } = plan;
  return (
    <div className="practice practice-home">
      {start && (
        <div className="practice-start">
          <StartHere {...start} />
        </div>
      )}
      <PlanCard {...plan} />
      <section className="practice-card" aria-labelledby="practice-topic">
        <h2 id="practice-topic">{STRINGS.practiceTopic}</h2>
        <p className="plan-text">{STRINGS.practiceTopicHint}</p>
        <TopicPick topics={topics} name={(t) => state.topic(t).name} open={openTopic} />
      </section>
      {hard > 0 && (
        <section className="practice-card" aria-labelledby="practice-hard">
          <h2 id="practice-hard">{STRINGS.practiceHard}</h2>
          <p className="plan-text">{planHard(hard)}</p>
          <div className="session-actions">
            <button type="button" className="pill-button" onClick={openHard}>
              {STRINGS.practiceGo}
            </button>
            {shortHard && (
              <button type="button" className="pill-button is-ghost" onClick={shortHard}>
                {STRINGS.simQuiz}
              </button>
            )}
          </div>
        </section>
      )}
      <section className="practice-card" aria-labelledby="practice-sim">
        <h2 id="practice-sim">{STRINGS.simTitle}</h2>
        <p className="plan-text">{STRINGS.simIntro}</p>
        <div className="session-actions">
          <button type="button" className="pill-button" onClick={openSim}>
            {simRunning ? STRINGS.simContinue : STRINGS.planSimStart}
          </button>
          {openQuiz && (
            <button type="button" className="pill-button is-ghost" onClick={openQuiz}>
              {STRINGS.simQuiz}
            </button>
          )}
        </div>
      </section>
    </div>
  );
}
