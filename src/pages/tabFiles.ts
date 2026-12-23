import { loadMath } from '../math/latex';
import { TAB_IDS, type TabId } from '../utils/coursePage';
import { loadable } from './loadable';

// Each tab is a file of its own, so a course opens with the files of the tab its address
// names and no more; the others follow once it is on the screen (`bringTabs`).

// A tab that shows formulas comes with KaTeX, so nothing jumps when they are drawn. Overview,
// where a shared link opens, shows none.
const withMath = async <T>(tab: Promise<T>): Promise<T> => {
  const [page] = await Promise.all([tab, loadMath()]);
  return page;
};

/** The tabs, each drawn at once when its files are here. A file is fetched once. */
export const TAB_FILES = {
  overview: loadable(() => import('../tabs/Overview')),
  practice: loadable(() => withMath(import('../tabs/Practice'))),
  exams: loadable(() => withMath(import('../tabs/Exams'))),
  search: loadable(() => withMath(import('./QuestionsView'))),
  insights: loadable(() => withMath(import('../tabs/Insights'))),
} satisfies Record<TabId, { bring: () => Promise<void> }>;

/** Fetches a tab's files ahead of its drawing; an unknown name draws Overview. */
export const bringTab = (tab: string): Promise<unknown> =>
  TAB_FILES[TAB_IDS.find((id) => id === tab) ?? 'overview'].bring();

/** Fetches every tab, so that moving between them never waits. */
export const bringTabs = (): Promise<unknown> => Promise.all(TAB_IDS.map(bringTab));
