import type { StartHereProps } from '../../components/layout/CourseHero/StartHere';
import type { QuestionLinks } from '../../components/question/QuestionTags';
import type { StudyMarks } from '../../components/question/StudyMenu';
import Icon from '../../components/ui/Icon';
import type { PracticeAddress } from '../../hooks/usePracticeAddress';
import { STRINGS } from '../../strings';
import type { Found } from '../../utils/questionSearch';
import type { PlanCardProps } from './Plan';
import HardView from './HardView';
import LadderView from './LadderView';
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

// Practice: the plan's ladders and today's walk, a topic of the student's choice, and the
// simulation, each on its own address; with none open, what there is to practise.
export default function Practice(props: Props) {
  const { address, plan, simulation, hard, start, study, chapterColor, goToExam, ...links } = props;
  const { goToPractice, showTopic, ...questionLinks } = links;
  const state = plan.state;
  const home = () => goToPractice({});
  const shared = { chapterColor, goToExam, study, ...questionLinks };

  if (address.sim)
    return (
      <div className="practice practice-sim">
        <Simulation {...simulation} back={home} />
      </div>
    );

  if (address.walk && state.walk.length)
    return (
      <div className="practice">
        <TodayWalk at={address.walk} go={address.setWalk} plan={state} toPlan={home} {...shared} />
      </div>
    );

  const back = (
    <button type="button" className="text-button practice-back" onClick={home}>
      <Icon name="chevronStart" size={15} />
      {STRINGS.practiceBack}
    </button>
  );

  if (address.hard)
    return (
      <div className="practice">
        {back}
        <HardView questions={hard} {...shared} />
      </div>
    );

  // A ladder, or with a review question that question alone; an unknown topic or question is
  // ignored, and the home shows.
  const topic = address.ladder;
  const review = topic && address.review ? state.reviewQuestion(topic, address.review) : null;
  const rungs = review ? [review] : topic ? state.ladder(topic) : [];
  if (rungs.length)
    return (
      <div className="practice">
        {back}
        <LadderView
          topic={topic}
          rungs={rungs}
          more={review ? null : state.moreQuestion(topic)}
          finished={
            state.canFinish && !review
              ? { on: state.topic(topic).finished, toggle: () => state.toggleFinished(topic) }
              : null
          }
          showAll={() => showTopic(topic)}
          {...shared}
        />
      </div>
    );

  return (
    <PracticeHome
      plan={plan}
      start={start}
      hard={hard.length}
      simRunning={simulation.state.current !== null}
      openTopic={(t) => goToPractice({ ladder: t })}
      openHard={() => goToPractice({ hard: '1' })}
      openSim={() => goToPractice({ sim: '1' })}
    />
  );
}
