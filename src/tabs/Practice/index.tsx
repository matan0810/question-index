import type { StartHereProps } from '../../components/layout/CourseHero/StartHere';
import type { QuestionLinks } from '../../components/question/QuestionTags';
import type { StudyMarks } from '../../components/question/StudyMenu';
import {
  HARD,
  LADDER,
  MIX,
  MIX_ON,
  SIM,
  SIM_ON,
  type PracticeAddress,
} from '../../hooks/usePracticeAddress';
import { SHORT_DEFAULT, type QuizFocus } from '../../utils/shortExam';
import type { Found } from '../../utils/questionSearch';
import { nextTopic } from '../../utils/session';
import type { PlanCardProps } from './Plan';
import { STRINGS } from '../../strings';
import ChosenSession from './ChosenSession';
import { isMixMark, mixQuestions } from '../../utils/mix';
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
  // A quiz starts at once on what it was asked for, untimed, and shows; not while a simulation
  // already runs. Its own screen adjusts it first.
  const running = simulation.state.current !== null;
  const quizNow = (focus: QuizFocus) => {
    simulation.state.start({ kind: 'short', focus, count: SHORT_DEFAULT }, 0);
    goToPractice({ [SIM]: '1' });
  };
  const quizOn = (topic: string) =>
    running || !simulation.quizGroups.some((g) => g.topics.includes(topic))
      ? null
      : () => quizNow({ topics: [topic], hard: false });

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

  if (address.mix) {
    const known = new Set(topics);
    const chosen = topics.filter((t) => address.mix.split(',').includes(t) && known.has(t));
    const marks = address.mixOn.split(',').filter(isMixMark);
    return (
      <div className="practice">
        <ChosenSession
          key={address.mix + address.mixOn}
          kicker={STRINGS.practiceMix}
          empty={STRINGS.mixEmpty}
          questions={mixQuestions(chosen, state.pool, marks, study)}
          at={address.at || address.lastAt(MIX)}
          go={address.setAt}
          shown={(key) => address.remember(MIX, key)}
          {...shared}
        />
      </div>
    );
  }

  if (address.hard)
    return (
      <div className="practice">
        <ChosenSession
          kicker={STRINGS.practiceHard}
          empty={STRINGS.practiceHardNone}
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
          shortExam={quizOn(topic)}
          at={address.at || (source && (address.lastAt(source) || state.ladderStart(topic)))}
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
      marks={study}
      openMix={(t, m) => goToPractice({ [MIX]: t.join(','), [MIX_ON]: m.join(',') })}
      openHard={() => goToPractice({ [HARD]: '1' })}
      shortHard={simulation.hard > 0 && !running ? () => quizNow({ topics: [], hard: true }) : null}
      quiz={
        running || !simulation.quizGroups.length
          ? null
          : {
              topics: simulation.quizGroups.flatMap((g) =>
                g.topics.map((key) => ({ key, name: simulation.topicName(key) })),
              ),
              initial: simulation.quizTopic,
              start: (topic) => quizNow({ topics: [topic], hard: false }),
              adjust: (topic) => goToPractice({ [SIM]: '1', [SIM_ON]: topic }),
            }
      }
      openSim={() => goToPractice({ sim: '1' })}
    />
  );
}
