import type { CSSProperties } from 'react';
import { Link } from 'react-router';
import Icon from '../components/ui/Icon';
import { courseColor } from '../courses';
import type { CourseListing } from '../../shared/courseDoc';
import { STRINGS, yearSpanText } from '../strings';

// A course on the home page: its number, its name in its colour, and its numbers; a locked
// one shows a lock beside its arrow instead, as the list holds nothing more of it.
export default function CourseCard({ course }: { course: CourseListing }) {
  const stats = course.lock
    ? []
    : ([
        [course.exams, STRINGS.statExams],
        [course.questions, STRINGS.statQuestions],
        [course.years ? yearSpanText(...course.years) : '—', STRINGS.statYears],
      ] as const);
  return (
    <Link
      to={`/course/${course.id}`}
      className="course-card"
      style={{ '--course': courseColor(course) } as CSSProperties}
    >
      <span className="course-card-head">
        <span>
          <small>
            {STRINGS.courseKicker} {course.course.number}
          </small>
          <b>{course.course.name}</b>
        </span>
        <span className="course-card-end">
          {course.lock && (
            <span
              className="course-card-lock"
              role="img"
              aria-label={course.lock === 'grant' ? STRINGS.lockGrant : STRINGS.lockSignIn}
              title={course.lock === 'grant' ? STRINGS.lockGrant : STRINGS.lockSignIn}
            >
              <Icon name="lock" size={15} />
            </span>
          )}
          <span className="course-card-go" aria-hidden="true">
            <Icon name="chevronEnd" size={18} />
          </span>
        </span>
      </span>
      <dl className="course-card-stats" hidden={!stats.length}>
        {stats.map(([value, label]) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
    </Link>
  );
}
