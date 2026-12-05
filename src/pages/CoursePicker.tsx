import { useEffect } from 'react';
import Footer from '../components/layout/Footer';
import TopBar from '../components/layout/TopBar';
import { COURSE_LIST, COURSE_REGISTRY } from '../courses';
import { readLastCourse } from '../hooks/useLastCourse';
import { STRINGS } from '../strings';
import { byUniversity } from '../utils/universities';
import ContinueHero from './ContinueHero';
import CourseCard from './CourseCard';

// The home page: back to the course last opened, or any course.
export default function CoursePicker() {
  useEffect(() => {
    document.title = STRINGS.brandName;
  }, []);
  const lastId = readLastCourse(new Set(Object.keys(COURSE_REGISTRY)));
  const last = lastId ? COURSE_REGISTRY[lastId] : undefined;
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
        {byUniversity(COURSE_LIST, (c) => c.COURSE.university).map((group) => (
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
