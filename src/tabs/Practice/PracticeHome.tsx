import { STRINGS, historySummary, planHard } from '../../strings';
import type { History } from '../../utils/history';
import { simScore } from '../../utils/simulation';
import PlanCard, { type PlanCardProps } from './Plan';
import GoButton from './GoButton';
import PracticeRow from './PracticeRow';
import PracticeWay from './PracticeWay';
import TopicsCard, { type TopicsCardProps } from './TopicsCard';
import { WIDE_QUERY, useMediaQuery } from '../../hooks/useMediaQuery';

interface Props {
  plan: PlanCardProps;
  /** The choice of topics, open on the home itself where there is room. */
  topics: TopicsCardProps;
  hard: number;
  simRunning: boolean;
  /** The choice of topics on its own screen. */
  openPick: () => void;
  openHard: () => void;
  /** A quiz of the hard ones, in real time; null when none can be given now. */
  shortHard: (() => void) | null;
  /** The quiz's own screen; null when none can be given now, or a simulation runs. */
  openQuiz: (() => void) | null;
  openSim: () => void;
  /** The past simulations and plans; their row shows once there is one. */
  history: History;
  openHistory: () => void;
}

/** How many there are and the last grade, or nothing with no history. */
const historyHint = ({ sims, plans }: History) => {
  const last = sims[0];
  return historySummary(sims.length, last ? simScore(last.parts, last.results) : 0, plans.length);
};

// Practice with nothing open: the study plan on top (or the way to it), then the ways to
// practise now. It only offers them; each one's choices wait on its own screen. On a wide
// screen with no plan to fill it, the choice of topics is open there instead of its row.
export default function PracticeHome(props: Props) {
  const {
    plan,
    topics,
    hard,
    simRunning,
    openPick,
    openHard,
    shortHard,
    openQuiz,
    openSim,
    ...rest
  } = props;
  const past = historyHint(rest.history);
  const planned = plan.state.plan && plan.state.plan.kind !== 'over';
  const open = useMediaQuery(WIDE_QUERY) && !planned;
  return (
    <div className={`practice practice-home${open ? ' is-open' : ''}`}>
      {open && <TopicsCard {...topics} />}
      <PlanCard {...plan} />
      <section className="practice-more" aria-labelledby="practice-more">
        <h2 id="practice-more">{planned || open ? STRINGS.practiceMore : STRINGS.practiceNow}</h2>
        <div className="practice-ways">
          {!open && (
            <PracticeWay
              icon="questions"
              title={STRINGS.practiceMix}
              hint={STRINGS.practiceMixHint}
              onClick={openPick}
            />
          )}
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
          {past && (
            <PracticeWay
              icon="history"
              title={STRINGS.history}
              hint={past}
              onClick={rest.openHistory}
            />
          )}
        </div>
      </section>
    </div>
  );
}
