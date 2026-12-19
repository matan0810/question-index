import { useEffect } from 'react';
import type { CourseListing } from '../../shared/courseDoc';
import Footer from '../components/layout/Footer';
import TopBar from '../components/layout/TopBar';
import LoadState from '../components/layout/LoadState';
import { isOpenCourse } from '../courses';
import { useCourseList } from '../hooks/useCourseList';
import { prepareSaved } from '../utils/prepareSaved';
import { readLastCourse } from '../hooks/useLastCourse';
import { STRINGS } from '../strings';
import { byUniversity } from '../utils/universities';
import ContinueHero from './ContinueHero';
import CourseCard from './CourseCard';

const NONE: CourseListing[] = [];

// The home page: back to the course last opened, or any course.
export default function CoursePicker() {
  useEffect(() => {
    document.title = STRINGS.brandName;
  }, []);
  const loaded = useCourseList();
  const all = loaded.state === 'ready' ? loaded.value : NONE;
  useEffect(() => {
    if (all.length) prepareSaved(all.map((c) => c.course.number));
  }, [all]);
  const lastId = readLastCourse(new Set(all.map((c) => c.id)));
  // Back to the course last opened, unless it has been locked since.
  const last = all.filter(isOpenCourse).find((c) => c.id === lastId);
  return (
    <div className="home-page">
      <TopBar />
      <main>
        {last ? (
          <ContinueHero course={last} />
        ) : (
          <section className="home-hero">
            <h1>{STRINGS.brandName}</h1>
            <p>{STRINGS.tagline}</p>
          </section>
        )}
        <h2 className="home-choose">{STRINGS.pickerChoose}</h2>
        <LoadState loaded={loaded} />
        {byUniversity(all, (c) => c.course.university).map((group) => (
          <section key={group.university} aria-label={group.university}>
            <h3 className="home-university">{group.university}</h3>
            <ul className="home-courses">
              {group.courses.map((course) => (
                <li key={course.id}>
                  <CourseCard course={course} />
                </li>
              ))}
            </ul>
          </section>
        ))}
      </main>
      <Footer />
    </div>
  );
}
