import type { CSSProperties } from 'react';
import { Link } from 'react-router';
import Icon from '../components/ui/Icon';
import { courseColor } from '../courses';
import type { CourseSummary } from '../../shared/courseDoc';
import { STRINGS, yearSpanText } from '../strings';

// A course on the home page: its number, its name in its colour, and its numbers.
export default function CourseCard({ course }: { course: CourseSummary }) {
  const stats = [
    [course.exams, STRINGS.statExams],
    [course.questions, STRINGS.statQuestions],
    [course.years ? yearSpanText(...course.years) : '—', STRINGS.statYears],
  ] as const;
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
        <span className="course-card-go" aria-hidden="true">
          <Icon name="chevronEnd" size={18} />
        </span>
      </span>
      <dl className="course-card-stats">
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
