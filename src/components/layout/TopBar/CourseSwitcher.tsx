import { Link } from 'react-router';
import type { Course } from '../../../courses/types';
import { COURSE_LIST, courseColor } from '../../../courses/index';
import { STRINGS } from '../../../strings';
import Icon from '../../ui/Icon';

// The current course, which opens to the others. The page remounts on a new course, so the
// menu closes by itself.
export default function CourseSwitcher({ course }: { course: Course }) {
  const others = COURSE_LIST.filter((c) => c.COURSE.number !== course.number);
  return (
    <details className="course-switcher">
      <summary aria-label={`${course.name}: ${STRINGS.switchCourse}`}>
        <Icon name="book" size={16} className="course-switcher-book" />
        <span>{course.shortName}</span>
        <Icon name="chevronDown" size={15} />
      </summary>
      <ul>
        {others.map((c) => (
          <li key={c.id}>
            <Link to={`/course/${c.id}`}>
              <i style={{ background: courseColor(c) }} aria-hidden="true" />
              {c.COURSE.name}
            </Link>
          </li>
        ))}
        <li>
          <Link to="/">{STRINGS.allCourses}</Link>
        </li>
      </ul>
    </details>
  );
}
