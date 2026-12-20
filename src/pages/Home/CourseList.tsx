import type { CourseListing } from '../../../shared/courseDoc';
import type { Standing } from '../../utils/courseStanding';
import { byUniversity } from '../../utils/universities';
import CourseCard from './CourseCard';

interface Props {
  title: string;
  courses: readonly CourseListing[];
  standings: ReadonlyMap<string, Standing>;
  /** Under a quiet line naming each university; the student's own courses need none. */
  byUniversity?: boolean;
}

// A titled grid of course cards.
export default function CourseList({ title, courses, standings, byUniversity: grouped }: Props) {
  const groups = grouped
    ? byUniversity(courses, (c) => c.course.university)
    : [{ university: '', courses }];
  return (
    <section aria-label={title}>
      <h2 className="home-choose">{title}</h2>
      {groups.map((group) => (
        <div key={group.university} className="home-group">
          {group.university && <h3 className="home-university">{group.university}</h3>}
          <ul className="home-courses">
            {group.courses.map((course) => (
              <li key={course.id}>
                <CourseCard course={course} standing={standings.get(course.id)} />
              </li>
            ))}
          </ul>
        </div>
      ))}
    </section>
  );
}
