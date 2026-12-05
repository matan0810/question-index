import { useEffect } from 'react';
import Footer from '../components/layout/Footer';
import TopBar from '../components/layout/TopBar';
import { COURSE_LIST, COURSE_REGISTRY } from '../courses';
import { readLastCourse } from '../hooks/useLastCourse';
import { STRINGS } from '../strings';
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
        <ul className="home-courses">
          {COURSE_LIST.map((course) => (
            <li key={course.id}>
              <CourseCard course={course} />
            </li>
          ))}
        </ul>
      </main>
      <Footer />
    </div>
  );
}
