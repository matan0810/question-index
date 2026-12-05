import type { CSSProperties } from 'react';
import { Link } from 'react-router';
import Icon from '../components/ui/Icon';
import { courseColor } from '../courses';
import type { CourseData } from '../courses/types';
import { STRINGS } from '../strings';

// The course the student last opened, one step away.
export default function ContinueHero({ course }: { course: CourseData }) {
  return (
    <section
      className="home-hero is-continue"
      style={{ '--course': courseColor(course) } as CSSProperties}
    >
      <p>{STRINGS.pickerContinue}</p>
      <h1>{course.COURSE.name}</h1>
      <Link to={`/course/${course.id}`} className="home-go">
        {STRINGS.pickerGo}
        <Icon name="chevronEnd" size={18} />
      </Link>
    </section>
  );
}
