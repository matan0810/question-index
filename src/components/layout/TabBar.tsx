import { useScrolledPast } from '../../hooks/useScrolledPast';
import { STRINGS } from '../../strings';
import type { TabId } from '../../utils/coursePage';
import Icon, { type IconName } from '../ui/Icon';
import { PRACTICE_TAB_ID, TABS_ID } from './ids';

// The order a student works in: the picture, practice, the exams, the questions, then the
// analysis.
// The ids are the addresses' `tab=` values; `search` keeps its old id so shared links work.
const TABS = [
  { id: 'overview', label: STRINGS.tabOverview, icon: 'overview' },
  { id: 'practice', label: STRINGS.tabPractice, icon: 'practice' },
  { id: 'exams', label: STRINGS.tabExams, icon: 'exams' },
  { id: 'search', label: STRINGS.tabQuestions, icon: 'questions' },
  { id: 'insights', label: STRINGS.tabInsights, icon: 'insights' },
] as const satisfies readonly { id: TabId; label: string; icon: IconName }[];

interface Props {
  tab: string;
  setTab: (id: string) => void;
}

// The tabs, in their place at the top of the page. Scrolled past, the same buttons stay as a
// thin strip along the top of the window, words alone, and the place they left keeps its
// height so nothing on the page moves.
export default function TabBar({ tab, setTab }: Props) {
  const { slot, height } = useScrolledPast();
  const stuck = height !== null;
  const open = (id: string) => {
    setTab(id);
    // From the strip, a tab opens at its start, not as far down as the last one was read.
    if (stuck) window.scrollTo(0, 0);
  };
  return (
    <div
      id={TABS_ID}
      ref={slot}
      className="tab-slot"
      style={stuck ? { blockSize: height } : undefined}
    >
      <div
        className={stuck ? 'tab-bar is-stuck' : 'tab-bar'}
        role="tablist"
        aria-label={STRINGS.tabsLabel}
      >
        {TABS.map((t) => (
          <button
            key={t.id}
            id={t.id === 'practice' ? PRACTICE_TAB_ID : undefined}
            type="button"
            role="tab"
            aria-selected={tab === t.id}
            className={tab === t.id ? 'tab is-on' : 'tab'}
            onClick={() => open(t.id)}
          >
            <Icon name={t.icon} size={21} />
            <span>{t.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
