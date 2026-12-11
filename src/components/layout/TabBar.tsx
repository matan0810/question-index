import { STRINGS } from '../../strings';
import type { TabId } from '../../utils/coursePage';
import Icon, { type IconName } from '../ui/Icon';
import { PRACTICE_TAB_ID, TABS_ID } from './ids';

// The order a student works in: the picture, practice, the exams, the questions, then the
// analysis.
// The ids are the addresses' `tab=` values; `search` keeps its old id so shared links work.
const TABS = [
  { id: 'overview', label: STRINGS.tabOverview, icon: 'overview' },
  { id: 'practice', label: STRINGS.tabPractice, icon: 'target' },
  { id: 'exams', label: STRINGS.tabExams, icon: 'exams' },
  { id: 'search', label: STRINGS.tabQuestions, icon: 'questions' },
  { id: 'heatmap', label: STRINGS.tabHeatmap, icon: 'heatmap' },
  { id: 'insights', label: STRINGS.tabInsights, icon: 'insights' },
] as const satisfies readonly { id: TabId; label: string; icon: IconName }[];

interface Props {
  tab: string;
  setTab: (id: string) => void;
}

export default function TabBar({ tab, setTab }: Props) {
  return (
    <div id={TABS_ID} className="tab-bar" role="tablist" aria-label={STRINGS.tabsLabel}>
      {TABS.map((t) => (
        <button
          key={t.id}
          id={t.id === 'practice' ? PRACTICE_TAB_ID : undefined}
          type="button"
          role="tab"
          aria-selected={tab === t.id}
          className={tab === t.id ? 'tab is-on' : 'tab'}
          onClick={() => setTab(t.id)}
        >
          <Icon name={t.icon} size={21} />
          <span>{t.label}</span>
        </button>
      ))}
    </div>
  );
}
