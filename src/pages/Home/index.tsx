import { useEffect } from 'react';
import type { CourseListing } from '../../../shared/courseDoc';
import Footer from '../../components/layout/Footer';
import TopBar from '../../components/layout/TopBar';
import LoadState from '../../components/layout/LoadState';
import { isOpenCourse } from '../../courses';
import { useAccount } from '../../hooks/useAccount';
import { useCourseList } from '../../hooks/useCourseList';
import { readLastCourse } from '../../hooks/useLastCourse';
import { useStandings } from '../../hooks/useStandings';
import { STRINGS } from '../../strings';
import { started } from '../../utils/courseStanding';
import { prepareSaved } from '../../utils/prepareSaved';
import ContinueHero from './ContinueHero';
import CourseList from './CourseList';
import HomeIntro from './HomeIntro';
import HomeSignIn from './HomeSignIn';

const NONE: CourseListing[] = [];

// The home page: back to the course last opened, the courses the student has started, and
// every other course; for a guest, what signing in gives (DESIGN.md, "Course picker").
export default function Home() {
  useEffect(() => {
    document.title = STRINGS.brandName;
  }, []);
  const account = useAccount();
  const loaded = useCourseList();
  const all = loaded.state === 'ready' ? loaded.value : NONE;
  useEffect(() => {
    if (all.length) prepareSaved(all.map((c) => c.course.number));
  }, [all]);
  const standings = useStandings(all);
  const lastId = readLastCourse(new Set(all.map((c) => c.id)));
  // Back to the course last opened, unless it has been locked since.
  const last = all.filter(isOpenCourse).find((c) => c.id === lastId);
  const isMine = (c: CourseListing) => {
    const s = standings.get(c.id);
    return s !== undefined && started(s);
  };
  const mine = all.filter(isMine);
  const rest = all.filter((c) => !isMine(c));
  return (
    <div className="home-page">
      <TopBar />
      <main>
        <div className={account ? 'home-top' : 'home-top is-guest'}>
          {last ? (
            <ContinueHero
              course={last}
              standing={standings.get(last.id)}
              name={account?.name ?? ''}
            />
          ) : (
            <HomeIntro />
          )}
          {!account && <HomeSignIn />}
        </div>
        <LoadState shape="cards" loaded={loaded} />
        {mine.length > 0 && (
          <CourseList title={STRINGS.pickerMine} courses={mine} standings={standings} />
        )}
        {rest.length > 0 && (
          <CourseList
            title={mine.length ? STRINGS.pickerMore : STRINGS.pickerChoose}
            courses={rest}
            standings={standings}
            byUniversity
          />
        )}
      </main>
      <Footer />
    </div>
  );
}
