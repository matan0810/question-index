import StartHere, { type StartHereProps } from '../../components/layout/CourseHero/StartHere';
import { STRINGS, planHard } from '../../strings';
import PlanCard, { type PlanCardProps } from './Plan';
import GoButton from './GoButton';
import PracticeRow from './PracticeRow';
import QuizCard from './QuizCard';
import PracticeMix from './PracticeMix';
import type { MixMark, MixMarks } from '../../utils/mix';

interface Props {
  plan: PlanCardProps;
  /** Where to start, here when the header has no room for it. */
  start: StartHereProps | null;
  /** The topics with questions to practise, in syllabus order. */
  topics: readonly string[];
  hard: number;
  simRunning: boolean;
  marks: MixMarks;
  openMix: (topics: readonly string[], marks: readonly MixMark[]) => void;
  openHard: () => void;
  /** A quiz of the hard ones, in real time; null when none can be given now. */
  shortHard: (() => void) | null;
  openSim: () => void;
  /** A quiz in one tap; null when none can be given now, or a simulation runs. */
  quiz: Parameters<typeof QuizCard>[0] | null;
}

// Practice with nothing open: the study plan on top (set up, or today's practice), then one
// list of the other ways in: any topic, a quiz, the questions marked hard, a simulation.
export default function PracticeHome(props: Props) {
  const {
    plan,
    start,
    topics,
    hard,
    simRunning,
    marks,
    openMix,
    openHard,
    shortHard,
    openSim,
    quiz,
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
      <section className="practice-card practice-more" aria-labelledby="practice-more">
        <h2 id="practice-more">{STRINGS.practiceMore}</h2>
        <section className="practice-row is-mix" aria-label={STRINGS.practiceMix}>
          <div className="practice-row-text">
            <h3>{STRINGS.practiceMix}</h3>
            <p>{STRINGS.practiceMixHint}</p>
          </div>
          <PracticeMix topics={topics} plan={state} marks={marks} open={openMix} />
        </section>
        {quiz && <QuizCard {...quiz} />}
        {hard > 0 && (
          <PracticeRow icon="hard" title={STRINGS.practiceHard} hint={planHard(hard)}>
            {shortHard && (
              <button type="button" className="text-button" onClick={shortHard}>
                {STRINGS.simQuiz}
              </button>
            )}
            <GoButton label={STRINGS.practiceGo} onClick={openHard} />
          </PracticeRow>
        )}
        <PracticeRow icon="exams" title={STRINGS.simTitle} hint={STRINGS.practiceSimHint}>
          <GoButton
            label={simRunning ? STRINGS.planContinue : STRINGS.simStart}
            name={simRunning ? STRINGS.simContinue : STRINGS.planSimStart}
            onClick={openSim}
          />
        </PracticeRow>
      </section>
    </div>
  );
}
