import { STRINGS, planHard } from '../../strings';
import PlanCard, { type PlanCardProps } from './Plan';
import GoButton from './GoButton';
import PracticeRow from './PracticeRow';
import PracticeWay from './PracticeWay';

interface Props {
  plan: PlanCardProps;
  hard: number;
  simRunning: boolean;
  /** The choice of topics. */
  openPick: () => void;
  openHard: () => void;
  /** A quiz of the hard ones, in real time; null when none can be given now. */
  shortHard: (() => void) | null;
  /** The quiz's own screen; null when none can be given now, or a simulation runs. */
  openQuiz: (() => void) | null;
  openSim: () => void;
}

// Practice with nothing open: the study plan on top (or the way to it), then the ways to
// practise now. It only offers them; each one's choices wait on its own screen.
export default function PracticeHome(props: Props) {
  const { plan, hard, simRunning, openPick, openHard, shortHard, openQuiz, openSim } = props;
  const planned = plan.state.plan && plan.state.plan.kind !== 'over';
  return (
    <div className="practice practice-home">
      <PlanCard {...plan} />
      <section className="practice-more" aria-labelledby="practice-more">
        <h2 id="practice-more">{planned ? STRINGS.practiceMore : STRINGS.practiceNow}</h2>
        <div className="practice-ways">
          <PracticeWay
            icon="questions"
            title={STRINGS.practiceMix}
            hint={STRINGS.practiceMixHint}
            onClick={openPick}
          />
          {openQuiz && (
            <PracticeWay
              icon="play"
              title={STRINGS.practiceQuiz}
              hint={STRINGS.practiceQuizHint}
              onClick={openQuiz}
            />
          )}
          <PracticeWay
            icon="exams"
            title={simRunning ? STRINGS.simContinue : STRINGS.practiceSim}
            hint={STRINGS.practiceSimHint}
            onClick={openSim}
          />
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
        </div>
      </section>
    </div>
  );
}
