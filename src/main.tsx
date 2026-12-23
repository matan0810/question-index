import { WordingProvider } from './context/WordingProvider';
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
// Hebrew and Latin only: the interface is Hebrew, and the other subsets were never used.
import '@fontsource/frank-ruhl-libre/hebrew-400.css';
import '@fontsource/frank-ruhl-libre/latin-400.css';
import './styles/fonts.css';
import './styles/global.css';
import './styles/shell.css';
import './styles/controls.css';
import './styles/settings.css';
import './styles/question.css';
import './styles/insights.css';
import './styles/exams.css';
import './styles/questions.css';
import './styles/heatmap.css';
import './styles/overview.css';
import './styles/practice.css';
import './styles/simulation.css';
import './styles/history.css';
import './styles/plan.css';
import './styles/practice-mix.css';
import './styles/home.css';
import './styles/access.css';
import './styles/print.css';
import App from './App';
import { ThemeProvider } from './context/ThemeContext';
import { registerServiceWorker } from './security/scriptUrl';
import { openCourse } from './pages/openCourse';
import { courseOfHash, courseOfPagePath } from './utils/coursePage';
import { prepareSaved } from './utils/prepareSaved';
import { savedCourseList } from './api/courses';
import { startSync } from './account/sync';

// A course's shared page, answered by the service worker with the site itself: open the course.
const shared = courseOfPagePath(location.pathname, import.meta.env.BASE_URL);
if (shared && !location.hash) location.replace(`${import.meta.env.BASE_URL}#/course/${shared}`);

// The site's own names saved by old releases (the theme, the last course) move before they
// are read; each course's own move when the course list comes (`prepareSaved`).
prepareSaved([]);

const root = document.getElementById('root');
if (!root) throw new Error('index.html has no #root');
const draw = () => {
  createRoot(root).render(
    <StrictMode>
      <ThemeProvider>
        <WordingProvider>
          <App />
        </WordingProvider>
      </ThemeProvider>
    </StrictMode>,
  );
  registerServiceWorker();
  startSync();
};

// A device that was here before (it has the course list) most likely has the course too, a
// moment away. The first drawing waits for it, and until then the browser keeps the page as it
// was: a refresh shows no loading screen. A course that takes longer gets one.
const COURSE_WAIT_MS = 600;
const id = courseOfHash(location.hash);
if (id && savedCourseList())
  void Promise.race([
    openCourse(id).catch(() => undefined),
    new Promise((resolve) => setTimeout(resolve, COURSE_WAIT_MS)),
  ]).then(draw);
else draw();
