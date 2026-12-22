import type { Course, Exam } from '../../../courses/types';
import { STRINGS } from '../../../strings';
import Icon from '../../ui/Icon';
import CourseFilters, { type CourseFiltersProps } from './CourseFilters';
import HeroStats from './HeroStats';

interface Props extends CourseFiltersProps {
  course: Course;
  /** The exams in view: the filters below already applied. */
  exams: readonly Exam[];
}

// Overview's card: the course, its numbers, and the filters. The other tabs start with the
// tabs themselves, as the top bar already names the course.
export default function CourseHero({ course, exams, ...row }: Props) {
  return (
    <section className="course-hero">
      <div className="course-hero-row">
        <div>
          <p className="course-hero-kicker">
            <Icon name="book" size={15} />
            {STRINGS.courseKicker} {course.number}
          </p>
          <h1>{course.name}</h1>
        </div>
        <HeroStats exams={exams} />
      </div>
      <CourseFilters {...row} />
    </section>
  );
}
