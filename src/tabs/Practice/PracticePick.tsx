import PracticeBack from './PracticeBack';
import StartHere, { type StartHereProps } from '../../components/layout/CourseHero/StartHere';
import { STRINGS } from '../../strings';
import PracticeMix, { type PracticeMixProps } from './PracticeMix';

interface Props extends PracticeMixProps {
  /** Where to start, for a student who has marked nothing yet. */
  start: StartHereProps | null;
  back: () => void;
}

// Questions by topic: a few topics to start from, or any the student chooses, before anything
// opens.
export default function PracticePick({ start, back, ...mix }: Props) {
  return (
    <div className="practice">
      <PracticeBack back={back} />
      <section className="practice-card" aria-labelledby="practice-pick">
        <h2 id="practice-pick">{STRINGS.practiceMix}</h2>
        {start && <StartHere {...start} />}
        <PracticeMix {...mix} />
      </section>
    </div>
  );
}
