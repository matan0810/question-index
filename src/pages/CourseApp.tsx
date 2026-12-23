import { useEffect, type CSSProperties } from 'react';
import CourseHero from '../components/layout/CourseHero';
import CourseFilters from '../components/layout/CourseHero/CourseFilters';
import Footer from '../components/layout/Footer';
import Guide from '../components/layout/Guide';
import ScrollProgress from '../components/layout/ScrollProgress';
import TabBar from '../components/layout/TabBar';
import TopBar from '../components/layout/TopBar';
import ReportDialog from '../components/question/ReportDialog';
import { CoveringContext } from '../context/covering';
import { FamiliesContext } from '../context/families';
import { courseColor } from '../courses';
import { courseUse, type UsePart } from '../../shared/usage';
import type { CourseData } from '../courses/types';
import { useCounted } from '../hooks/useCounted';
import { useCourseState } from '../hooks/useCourseState';
import CourseTabs from './CourseTabs';
import { bringTabs } from './tabFiles';

// A course's page: its card with the filters, the tabs and the tab that is open; on a phone the
// card is Overview's alone. The state is wired in useCourseState; the page and the tabs only show it.
export default function CourseApp({ course }: { course: CourseData }) {
  const state = useCourseState(course);
  const { navigation, global, reserved, report } = state;
  const { exams: counted, ...filters } = state.header;
  useCounted(state.uses.map((part: UsePart) => courseUse(course.id, part)));
  // Now the course shows, the other tabs come; one that fails is asked for again when opened.
  useEffect(() => void bringTabs().catch(() => undefined), []);

  return (
    <FamiliesContext.Provider value={state.families}>
      <CoveringContext.Provider value={!reserved.open}>
        <div className="course-page" style={{ '--course': courseColor(course) } as CSSProperties}>
          <ScrollProgress />
          <TopBar
            course={course.COURSE}
            courseId={course.id}
            progress={state.settingsProgress}
            showGuide={state.guideState.show}
            reserved={reserved.settings}
          />
          <main>
            {state.card ? (
              <CourseHero course={course.COURSE} exams={counted} {...filters} />
            ) : (
              <h1 className="visually-hidden">{course.COURSE.name}</h1>
            )}
            <TabBar tab={navigation.activeTab} setTab={navigation.setActiveTab} />
            {!state.card && <CourseFilters {...filters} />}
            <CourseTabs
              course={course}
              exams={state.exams}
              tab={navigation.activeTab}
              navigation={navigation}
              examFilters={state.examFilters}
              searchFilters={state.searchFilters}
              practice={state.practice}
              hard={state.hard}
              activeLecturer={global.activeLecturer}
              reserved={reserved.set}
              hidden={reserved.hidden}
              reservedView={reserved.settings.view}
              examFormat={state.examFormat}
              study={state.study}
              marked={state.marked}
              start={state.tabStart}
              plan={state.plan.card}
              simulation={state.simulation}
              history={state.history}
              widenYears={state.widenYears}
            />
          </main>
          <Footer />
          {state.guideState.open && <Guide onClose={state.guideState.close} />}
          {report.key && (
            <ReportDialog
              course={course.id}
              exams={course.EXAMS}
              questionKey={report.key}
              onClose={report.close}
            />
          )}
        </div>
      </CoveringContext.Provider>
    </FamiliesContext.Provider>
  );
}
