import { lazy, Suspense, useCallback, useEffect, useState } from 'react';
import { HashRouter, Navigate, Route, Routes, useLocation, useParams } from 'react-router';
import ScrollToTop from './components/layout/ScrollToTop';
import { onRefused } from './api/courses';
import ErrorBoundary from './components/layout/ErrorBoundary';
import LoadState from './components/layout/LoadState';
import TopBar from './components/layout/TopBar';
import { useAccount } from './hooks/useAccount';
import { useCounted } from './hooks/useCounted';
import { useLoaded } from './hooks/useLoaded';
import LockedCourse from './pages/LockedCourse';
import SignedIn from './pages/SignedIn';
import SignIn from './pages/SignIn';
import CoursePicker from './pages/Home';
import { openCourse, openedCourse } from './pages/openCourse';
import { renameAddress } from './utils/renames';

// What the home page does not need comes when it is asked for, so the site opens sooner; the
// built page has the browser fetch it once idle (vite.config.ts, `lazyFiles`).
const Admin = lazy(() => import('./pages/Admin'));
const Privacy = lazy(() => import('./pages/Privacy'));

// A course is opened again whenever the account changes (signing in may open a locked one), and
// when the server refuses the one shown from this device's copy.
function CourseLoader() {
  const { courseId = '' } = useParams();
  const account = useAccount();
  const [refused, setRefused] = useState(0);
  useEffect(() => onRefused(() => setRefused((n) => n + 1)), []);
  return (
    <CourseOpener key={`${account?.token ?? ''} ${refused} ${courseId}`} courseId={courseId} />
  );
}

// A course id from the address: this device's copy or the server's, an unknown one back to the
// picker. One already here (src/main.tsx) is in the first drawing.
function CourseOpener({ courseId }: { courseId: string }) {
  const load = useCallback(() => openCourse(courseId), [courseId]);
  const loaded = useLoaded(load, openedCourse(courseId));
  const { search } = useLocation();
  if (loaded.state !== 'ready')
    return (
      <div className="home-page">
        <TopBar />
        {/* Trying again opens the page anew: after a release its old files may be gone. */}
        <LoadState
          shape="course"
          loaded={
            loaded.state === 'failed'
              ? { state: 'failed', retry: () => window.location.reload() }
              : loaded
          }
        />
      </div>
    );
  const { loaded: opened, CourseApp, name } = loaded.value;
  if (!opened) return <Navigate to="/" replace />;
  if ('lock' in opened) return <LockedCourse lock={opened.lock} name={name} />;
  const { course } = opened;
  // An old address (a renamed exam, topic or type in it) opens under the new names.
  const renamed = renameAddress(`#/course/${courseId}${search}`, (id) =>
    id === course.id ? course.RENAMED : undefined,
  );
  if (renamed) return <Navigate to={renamed.slice(1)} replace />;
  return <CourseApp course={course} />;
}

const VISIT = ['visit'];
const VISIT_SIGNED_IN = ['visit', 'account'];

export default function App() {
  useCounted(useAccount() ? VISIT_SIGNED_IN : VISIT);
  return (
    <HashRouter>
      <ScrollToTop />
      <ErrorBoundary>
        <Suspense fallback={<LoadState loaded={{ state: 'loading' }} />}>
          <Routes>
            <Route path="/" element={<CoursePicker />} />
            <Route path="/course/:courseId" element={<CourseLoader />} />
            <Route path="/sign-in" element={<SignIn />} />
            <Route path="/signed-in/:code?" element={<SignedIn />} />
            <Route path="/privacy" element={<Privacy />} />
            <Route path="/admin" element={<Admin />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Suspense>
      </ErrorBoundary>
    </HashRouter>
  );
}
