import type { StartHereProps } from '../../components/layout/CourseHero/StartHere';
import type { QuestionLinks } from '../../components/question/QuestionTags';
import type { StudyMarks } from '../../components/question/StudyMenu';
import {
  HARD,
  HISTORY,
  MIX,
  MIX_ON,
  PICK,
  SIM,
  SIM_ON,
  type PracticeAddress,
} from '../../hooks/usePracticeAddress';
import type { HistoryState } from '../../hooks/useHistory';
import { SHORT_DEFAULT, type QuizFocus } from '../../utils/shortExam';
import type { Found } from '../../utils/questionSearch';
import type { PlanCardProps } from './Plan';
import { STRINGS } from '../../strings';
import ChosenSession from './ChosenSession';
import History from './History';
import { isMixMark, mixQuestions } from '../../utils/mix';
import PracticeHome from './PracticeHome';
import PracticePick from './PracticePick';
import Simulation, { type SimulationProps } from './Simulation';
import TodayWalk from './TodayWalk';
import TopicLadder from './TopicLadder';
import type { TopicsCardProps } from './TopicsCard';

interface Props extends QuestionLinks {
  address: PracticeAddress;
  plan: PlanCardProps;
  simulation: SimulationProps;
  history: HistoryState;
  /** The questions marked hard. */
  hard: readonly Found[];
  /** Where to start, above the choice of topics, until something is marked. */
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
  const {
    address,
    plan,
    simulation,
    history,
    hard,
    start,
    study,
    chapterColor,
    goToExam,
    ...links
  } = props;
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

  if (address.history)
    return (
      <History
        state={history}
        at={address.history}
        open={(id) => goToPractice({ [HISTORY]: id })}
        found={simulation.state.found}
        topicName={links.topicName}
        back={home}
      />
    );

  if (address.walk && state.walk.length)
    return (
      <div className="practice">
        <TodayWalk at={address.walk} go={address.setWalk} plan={state} {...shared} />
      </div>
    );

  // The student's mix, or the questions marked hard.
  const chosen = address.mix
    ? {
        id: MIX,
        kicker: STRINGS.practiceMix,
        empty: STRINGS.mixEmpty,
        questions: mixQuestions(
          topics.filter((t) => address.mix.split(',').includes(t)),
          state.pool,
          address.mixOn.split(',').filter(isMixMark),
          study,
        ),
      }
    : address.hard
      ? { id: HARD, kicker: STRINGS.practiceHard, empty: STRINGS.practiceHardNone, questions: hard }
      : null;
  if (chosen)
    return (
      <div className="practice">
        <ChosenSession
          key={address.mix + address.mixOn}
          kicker={chosen.kicker}
          empty={chosen.empty}
          questions={chosen.questions}
          at={address.at || address.lastAt(chosen.id)}
          go={address.setAt}
          shown={(key) => address.remember(chosen.id, key)}
          {...shared}
        />
      </div>
    );

  // A ladder, or with a review question that question alone; an unknown topic or question is
  // ignored, and the home shows.
  const topic = address.ladder;
  const review = topic && address.review ? state.reviewQuestion(topic, address.review) : null;
  if (review || (topic && state.ladder(topic).length))
    return (
      <div className="practice">
        <TopicLadder
          key={topic}
          topic={topic}
          review={review}
          plan={state}
          address={address}
          topics={topics}
          openTopic={openTopic}
          showAll={() => showTopic(topic)}
          shortExam={quizOn(topic)}
          {...shared}
        />
      </div>
    );

  const choice: TopicsCardProps = {
    start,
    topics,
    plan: state,
    marks: study,
    open: (t, m) => goToPractice({ [MIX]: t.join(','), [MIX_ON]: m.join(',') }),
  };
  if (address.pick) return <PracticePick {...choice} back={home} />;

  return (
    <PracticeHome
      plan={plan}
      topics={choice}
      hard={hard.length}
      history={history.history}
      openHistory={() => goToPractice({ [HISTORY]: '1' })}
      simRunning={running}
      openPick={() => goToPractice({ [PICK]: '1' })}
      openHard={() => goToPractice({ [HARD]: '1' })}
      shortHard={simulation.hard > 0 && !running ? () => quizNow({ topics: [], hard: true }) : null}
      openQuiz={
        running || !simulation.quizGroups.length
          ? null
          : () => goToPractice({ [SIM]: '1', [SIM_ON]: simulation.quizTopic })
      }
      openSim={() => goToPractice({ [SIM]: '1' })}
    />
  );
}
