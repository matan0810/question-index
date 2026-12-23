import { loadCourse, loadCourseList } from './api/courses';
import { courseOfHash, tabOfHash } from './utils/coursePage';
import { bringTab, bringTabs } from './pages/tabFiles';
import { sendError } from './utils/sendError';

// An error nothing caught is told to the owner (src/api/errors.ts), from the first moment.
addEventListener('error', (e) => sendError(e.error));
addEventListener('unhandledrejection', (e) => sendError(e.reason));

// The page's first script, small on purpose: what the address needs from the server is asked
// for at once, while the rest of the site is still on its way (vite.config.ts names those
// files in the page, so they come at the same time). The screens find the same requests
// under way (`src/api/courses.ts` makes each once) and show a failure themselves.
const quiet = () => undefined;
const bringCourse = () => void import('./pages/CourseApp').catch(quiet);

const list = loadCourseList();
const id = courseOfHash(location.hash);
if (id) {
  loadCourse(id).catch(quiet);
  bringCourse();
  bringTab(tabOfHash(location.hash)).catch(quiet);
  list.catch(quiet);
} else {
  // Elsewhere they wait until the list is here, so they never slow the first screen, and a
  // course then opens at once.
  list
    .then(() => {
      bringCourse();
      return bringTabs();
    })
    .catch(quiet);
}
void import('./main');
