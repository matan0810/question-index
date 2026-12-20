import type { CSSProperties } from 'react';
import { Link } from 'react-router';
import Icon from '../../components/ui/Icon';
import { courseColor } from '../../courses';
import type { CourseSummary } from '../../../shared/courseDoc';
import { pickerContinueNamed, STRINGS } from '../../strings';
import type { Standing } from '../../utils/courseStanding';
import CourseProgress from './CourseProgress';

interface Props {
  course: CourseSummary;
  standing: Standing | undefined;
  /** The student's first name, signed in; '' for a guest. */
  name: string;
}

// The course the student last opened, one step away, with how far they are in it.
export default function ContinueHero({ course, standing, name }: Props) {
  return (
    <section
      className="home-hero is-continue"
      style={{ '--course': courseColor(course) } as CSSProperties}
    >
      <p>{pickerContinueNamed(name)}</p>
      <h1>{course.course.name}</h1>
      {standing && (standing.done > 0 || standing.examIn !== null) && (
        <CourseProgress standing={standing} questions={course.questions} chip />
      )}
      <Link to={`/course/${course.id}`} className="home-go">
        {STRINGS.pickerGo}
        <Icon name="chevronEnd" size={18} />
      </Link>
    </section>
  );
}
