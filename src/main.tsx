import { WordingProvider } from './context/WordingProvider';
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
// Hebrew and Latin only: the interface is Hebrew, and the other subsets were never used.
import '@fontsource/heebo/hebrew-400.css';
import '@fontsource/heebo/latin-400.css';
import '@fontsource/heebo/hebrew-600.css';
import '@fontsource/heebo/latin-600.css';
import '@fontsource/heebo/hebrew-700.css';
import '@fontsource/heebo/latin-700.css';
import '@fontsource/heebo/hebrew-800.css';
import '@fontsource/heebo/latin-800.css';
import '@fontsource/heebo/hebrew-900.css';
import '@fontsource/heebo/latin-900.css';
import '@fontsource/frank-ruhl-libre/hebrew-400.css';
import '@fontsource/frank-ruhl-libre/latin-400.css';
import '@fontsource/frank-ruhl-libre/hebrew-700.css';
import '@fontsource/frank-ruhl-libre/latin-700.css';
import '@fontsource/frank-ruhl-libre/hebrew-900.css';
import '@fontsource/frank-ruhl-libre/latin-900.css';
import 'katex/dist/katex.min.css';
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
import './styles/plan.css';
import './styles/practice-mix.css';
import './styles/home.css';
import './styles/print.css';
import App from './App';
import { ThemeProvider } from './context/ThemeContext';
import { COURSE_REGISTRY } from './courses';
import { registerServiceWorker } from './security/scriptUrl';
import { courseOfPagePath } from './utils/coursePage';
import { renameAddress, renameSaved, renamer } from './utils/renames';
import { courseSavedKeys, moveLegacyKeys } from './utils/savedKeys';

// Before anything reads them: names saved by releases up to 1.9 move to their new ones, and
// renamed exams, topics and types are renamed in what was saved and in the address.
try {
  moveLegacyKeys(
    localStorage,
    Object.values(COURSE_REGISTRY).map((c) => c.COURSE.number),
  );
  for (const course of Object.values(COURSE_REGISTRY))
    if (course.RENAMED)
      renameSaved(localStorage, courseSavedKeys(course.COURSE.number), renamer(course.RENAMED));
} catch {
  // Storage blocked: nothing saved to move.
}
const renameThisAddress = () => {
  const renamed = renameAddress(location.hash, (id) => COURSE_REGISTRY[id]?.RENAMED);
  if (renamed) history.replaceState(history.state, '', renamed);
};
renameThisAddress();
// An old address pasted into an open tab: added before the router's own listener, so the
// router reads the renamed address.
addEventListener('popstate', renameThisAddress);

// A course's shared page, answered by the service worker with the site itself: open the course.
const shared = courseOfPagePath(location.pathname, import.meta.env.BASE_URL);
if (shared && !location.hash) location.replace(`${import.meta.env.BASE_URL}#/course/${shared}`);

const root = document.getElementById('root');
if (!root) throw new Error('index.html has no #root');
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
