import type { CSSProperties } from 'react';
import { Link } from 'react-router';
import Icon from '../components/ui/Icon';
import { courseColor } from '../courses';
import type { CourseData } from '../courses/types';
import { STRINGS, yearSpanText } from '../strings';
import { countQuestions } from '../utils/aggregate';

// A course on the home page: its number, its name in its colour, and its numbers.
export default function CourseCard({ course }: { course: CourseData }) {
  const years = course.EXAMS.map((e) => e.year);
  const stats = [
    [course.EXAMS.length, STRINGS.statExams],
    [countQuestions(course.EXAMS), STRINGS.statQuestions],
    [years.length ? yearSpanText(Math.min(...years), Math.max(...years)) : '—', STRINGS.statYears],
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
            {STRINGS.courseKicker} {course.COURSE.number}
          </small>
          <b>{course.COURSE.name}</b>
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
