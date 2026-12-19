import { useCallback } from 'react';
import { HashRouter, Navigate, Route, Routes, useLocation, useParams } from 'react-router';
import { loadCourse, loadCourseList } from './api/courses';
import ErrorBoundary from './components/layout/ErrorBoundary';
import LoadState from './components/layout/LoadState';
import TopBar from './components/layout/TopBar';
import { useLoaded } from './hooks/useLoaded';
import CourseApp from './pages/CourseApp';
import Privacy from './pages/Privacy';
import SignedIn from './pages/SignedIn';
import CoursePicker from './pages/CoursePicker';
import { prepareSaved } from './utils/prepareSaved';
import { renameAddress } from './utils/renames';

/** A course and every course's number, its saved data made ready before anything reads it. */
async function openCourse(id: string) {
  const [list, course] = await Promise.all([loadCourseList(), loadCourse(id)]);
  if (course)
    prepareSaved(
      list.map((c) => c.course.number),
      course,
    );
  return course;
}

// A course id from the address: loaded from the server, an unknown one back to the picker.
function CourseLoader() {
  const { courseId = '' } = useParams();
  const load = useCallback(() => openCourse(courseId), [courseId]);
  const loaded = useLoaded(load);
  const { search } = useLocation();
  if (loaded.state !== 'ready')
    return (
      <div className="home-page">
        <TopBar />
        <LoadState loaded={loaded} />
      </div>
    );
  const course = loaded.value;
  if (!course) return <Navigate to="/" replace />;
  // An old address (a renamed exam, topic or type in it) opens under the new names.
  const renamed = renameAddress(`#/course/${courseId}${search}`, (id) =>
    id === course.id ? course.RENAMED : undefined,
  );
  if (renamed) return <Navigate to={renamed.slice(1)} replace />;
  return <CourseApp key={courseId} course={course} />;
}

export default function App() {
  return (
    <HashRouter>
      <ErrorBoundary>
        <Routes>
          <Route path="/" element={<CoursePicker />} />
          <Route path="/course/:courseId" element={<CourseLoader />} />
          <Route path="/signed-in" element={<SignedIn />} />
          <Route path="/privacy" element={<Privacy />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </ErrorBoundary>
    </HashRouter>
  );
}
