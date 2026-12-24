import type { StartHereProps } from '../../components/layout/CourseHero/StartHere';
import type { QuestionLinks } from '../../components/question/QuestionTags';
import type { StudyMarks } from '../../components/question/StudyMenu';
import {
  HISTORY,
  MIX,
  MIX_ON,
  PICK,
  SIM,
  HARD,
  type PracticeAddress,
} from '../../hooks/usePracticeAddress';
import type { HistoryState } from '../../hooks/useHistory';
import type { Found } from '../../utils/questionSearch';
import type { PlanCardProps } from './Plan';
import ChosenSession from './ChosenSession';
import History from './History';
import { chosenSet } from './chosenSet';
import { quizzes } from './quizzes';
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
  const quiz = quizzes(simulation, goToPractice);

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

  const chosen = chosenSet(address, { topics, pool: state.pool, marks: study, hard });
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
          shortExam={quiz.on(topic)}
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
      simRunning={quiz.running}
      openPick={() => goToPractice({ [PICK]: '1' })}
      openHard={() => goToPractice({ [HARD]: '1' })}
      shortHard={quiz.hard}
      openQuiz={quiz.open}
      openSim={() => goToPractice({ [SIM]: '1' })}
    />
  );
}
