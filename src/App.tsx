import { useCallback } from 'react';
import { HashRouter, Navigate, Route, Routes, useLocation, useParams } from 'react-router';
import ScrollToTop from './components/layout/ScrollToTop';
import { loadCourse, loadCourseList } from './api/courses';
import ErrorBoundary from './components/layout/ErrorBoundary';
import LoadState from './components/layout/LoadState';
import TopBar from './components/layout/TopBar';
import { useAccount } from './hooks/useAccount';
import { useLoaded } from './hooks/useLoaded';
import Admin from './pages/Admin';
import CourseApp from './pages/CourseApp';
import LockedCourse from './pages/LockedCourse';
import Privacy from './pages/Privacy';
import SignedIn from './pages/SignedIn';
import CoursePicker from './pages/CoursePicker';
import { prepareSaved } from './utils/prepareSaved';
import { renameAddress } from './utils/renames';

/**
 * A course, whole or locked, with its name from the list; a whole one's saved data made ready
 * before anything reads it.
 */
async function openCourse(id: string) {
  const [list, loaded] = await Promise.all([loadCourseList(), loadCourse(id)]);
  if (loaded && 'course' in loaded)
    prepareSaved(
      list.map((c) => c.course.number),
      loaded.course,
    );
  return { loaded, name: list.find((c) => c.id === id)?.course.name ?? id };
}

// A course is opened again whenever the account changes: signing in may open a locked one.
function CourseLoader() {
  const account = useAccount();
  return <CourseOpener key={account?.token ?? ''} />;
}

// A course id from the address: loaded from the server, an unknown one back to the picker.
function CourseOpener() {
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
  const { loaded: opened, name } = loaded.value;
  if (!opened) return <Navigate to="/" replace />;
  if ('lock' in opened) return <LockedCourse lock={opened.lock} name={name} />;
  const { course } = opened;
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
      <ScrollToTop />
      <ErrorBoundary>
        <Routes>
          <Route path="/" element={<CoursePicker />} />
          <Route path="/course/:courseId" element={<CourseLoader />} />
          <Route path="/signed-in" element={<SignedIn />} />
          <Route path="/privacy" element={<Privacy />} />
          <Route path="/admin" element={<Admin />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </ErrorBoundary>
    </HashRouter>
  );
}
