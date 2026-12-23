import StartHere, { type StartHereProps } from '../../components/layout/CourseHero/StartHere';
import { STRINGS } from '../../strings';
import PracticeMix, { type PracticeMixProps } from './PracticeMix';

export interface TopicsCardProps extends PracticeMixProps {
  /** Where to start, for a student who has marked nothing yet. */
  start: StartHereProps | null;
}

// Questions by topic: a few topics to start from, or any the student chooses, before anything
// opens.
export default function TopicsCard({ start, ...mix }: TopicsCardProps) {
  return (
    <section className="practice-card" aria-labelledby="practice-pick">
      <h2 id="practice-pick">{STRINGS.practiceMix}</h2>
      {start && <StartHere {...start} />}
      <PracticeMix {...mix} />
    </section>
  );
}
