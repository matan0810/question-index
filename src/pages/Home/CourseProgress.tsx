import Icon from '../../components/ui/Icon';
import { homeDone, planDaysLeft, STRINGS } from '../../strings';
import type { Standing } from '../../utils/courseStanding';

interface Props {
  standing: Standing;
  questions: number;
  /** The days to the exam as a chip over the bar, on the continue card. */
  chip?: boolean;
}

// How far the student is in a course: a bar of the questions done, and the days to the exam
// when a study plan holds one.
export default function CourseProgress({ standing, questions, chip }: Props) {
  const { done, examIn } = standing;
  const share = questions ? Math.round((done / questions) * 100) : 0;
  const exam = examIn !== null && (
    <span className={chip ? 'home-exam is-chip' : 'home-exam'}>
      {chip && <Icon name="calendar" size={15} />}
      {planDaysLeft(examIn)}
    </span>
  );
  return (
    <div className="home-progress">
      {chip && exam}
      <div
        className="home-progress-bar"
        role="progressbar"
        aria-label={STRINGS.homeProgress}
        aria-valuenow={share}
        aria-valuemin={0}
        aria-valuemax={100}
      >
        <span style={{ inlineSize: `${share}%` }} />
      </div>
      <div className="home-progress-text">
        <span>{homeDone(done, questions)}</span>
        {chip ? <span>{share}%</span> : exam}
      </div>
    </div>
  );
}
