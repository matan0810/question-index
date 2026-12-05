import { HashRouter, Navigate, Route, Routes, useParams } from 'react-router';
import ErrorBoundary from './components/layout/ErrorBoundary';
import { COURSE_REGISTRY } from './courses';
import CourseApp from './pages/CourseApp';
import CoursePicker from './pages/CoursePicker';

// A course id from the address: an unknown one goes back to the course picker.
function CourseLoader() {
  const { courseId = '' } = useParams();
  const course = COURSE_REGISTRY[courseId];
  if (!course) return <Navigate to="/" replace />;
  return <CourseApp key={courseId} course={course} />;
}

export default function App() {
  return (
    <HashRouter>
      <ErrorBoundary>
        <Routes>
          <Route path="/" element={<CoursePicker />} />
          <Route path="/course/:courseId" element={<CourseLoader />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </ErrorBoundary>
    </HashRouter>
  );
}
