import type { StartHereProps } from '../../components/layout/CourseHero/StartHere';
import type { QuestionLinks } from '../../components/question/QuestionTags';
import type { StudyMarks } from '../../components/question/StudyMenu';
import { HARD, LADDER, SIM, SIM_ON, type PracticeAddress } from '../../hooks/usePracticeAddress';
import { QUIZ_ALL, QUIZ_HARD } from '../../utils/shortExam';
import type { Found } from '../../utils/questionSearch';
import { nextTopic } from '../../utils/session';
import type { PlanCardProps } from './Plan';
import HardSession from './HardSession';
import LadderSession from './LadderSession';
import PracticeHome from './PracticeHome';
import Simulation, { type SimulationProps } from './Simulation';
import TodayWalk from './TodayWalk';

interface Props extends QuestionLinks {
  address: PracticeAddress;
  plan: PlanCardProps;
  simulation: SimulationProps;
  /** The questions marked hard. */
  hard: readonly Found[];
  /** Where to start, when the header has no room for it (a phone). */
  start: StartHereProps | null;
  study: StudyMarks;
  chapterColor: (chapter: string) => string;
  goToExam: (code: string) => void;
  /** Practice's home, or something of it by its address keys. */
  goToPractice: (values: Readonly<Record<string, string>>) => void;
  /** All a topic's questions, in Questions. */
  showTopic: (topic: string) => void;
}

// Practice: every session (today's questions, a topic's ladder, the review question, the
// questions marked hard) and the simulation, each on its own address; with none open, what
// there is to practise.
export default function Practice(props: Props) {
  const { address, plan, simulation, hard, start, study, chapterColor, goToExam, ...links } = props;
  const { goToPractice, showTopic, ...questionLinks } = links;
  const state = plan.state;
  const home = () => goToPractice({});
  const openTopic = (t: string) => goToPractice({ ladder: t });
  const topics = state.syllabus.filter((t) => state.ladder(t).length > 0);
  const shared = { chapterColor, goToExam, study, back: home, ...questionLinks };
  // A quiz opens the simulation's start with it chosen; not while one already runs.
  const running = simulation.state.current !== null;
  const shortExam = (focus: string) =>
    running ? null : () => goToPractice({ [SIM]: '1', [SIM_ON]: focus });

  if (address.sim)
    return (
      <div className="practice practice-sim">
        <Simulation {...simulation} focus={address.simOn} back={home} />
      </div>
    );

  if (address.walk && state.walk.length)
    return (
      <div className="practice">
        <TodayWalk at={address.walk} go={address.setWalk} plan={state} {...shared} />
      </div>
    );

  if (address.hard)
    return (
      <div className="practice">
        <HardSession
          questions={hard}
          at={address.at || address.lastAt(HARD)}
          go={address.setAt}
          shown={(key) => address.remember(HARD, key)}
          {...shared}
        />
      </div>
    );

  // A ladder, or with a review question that question alone; an unknown topic or question is
  // ignored, and the home shows.
  const topic = address.ladder;
  const review = topic && address.review ? state.reviewQuestion(topic, address.review) : null;
  const questions = review ? [review] : topic ? state.ladder(topic) : [];
  if (questions.length) {
    const next = nextTopic(topics, topic);
    const source = review ? '' : `${LADDER}:${topic}`;
    return (
      <div className="practice">
        <LadderSession
          key={topic}
          topic={topic}
          questions={questions}
          review={review !== null}
          more={state.moreQuestion(topic)}
          finished={
            state.canFinish
              ? { on: state.topic(topic).finished, toggle: () => state.toggleFinished(topic) }
              : null
          }
          next={next === null ? null : { key: next, name: state.topic(next).name }}
          openTopic={openTopic}
          showAll={() => showTopic(topic)}
          shortExam={
            simulation.quizGroups.some((g) => g.topics.includes(topic)) ? shortExam(topic) : null
          }
          at={address.at || (source && address.lastAt(source))}
          go={address.setAt}
          shown={(key) => source && address.remember(source, key)}
          {...shared}
        />
      </div>
    );
  }

  return (
    <PracticeHome
      plan={plan}
      start={start}
      topics={topics}
      hard={hard.length}
      simRunning={running}
      openTopic={openTopic}
      openHard={() => goToPractice({ [HARD]: '1' })}
      shortHard={simulation.hard > 0 ? shortExam(QUIZ_HARD) : null}
      openQuiz={simulation.quizGroups.length ? shortExam(QUIZ_ALL) : null}
      openSim={() => goToPractice({ sim: '1' })}
    />
  );
}
