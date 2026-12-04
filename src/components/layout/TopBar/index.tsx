import { Link } from 'react-router';
import type { Course } from '../../../courses/types';
import { STRINGS } from '../../../strings';
import CourseSwitcher from './CourseSwitcher';
import StudySwitch from './StudySwitch';
import ThemeButton from './ThemeButton';

interface Props {
  /** Absent on the course picker: the bar then has the brand and the theme only. */
  course?: Course;
  studyMode?: boolean;
  toggleStudyMode?: () => void;
}

// The mark is the site's own favicon, so the bar and the tab can never show two marks.
const MARK = `${import.meta.env.BASE_URL}favicon.svg`;

export default function TopBar({ course, studyMode, toggleStudyMode }: Props) {
  return (
    <header className="top-bar">
      <nav className="top-bar-start" aria-label={STRINGS.brandName}>
        <Link to="/" className="top-bar-home" aria-label={STRINGS.homeLabel}>
          <img src={MARK} alt="" width={34} height={34} />
          <span>{STRINGS.brandName}</span>
        </Link>
        {course && <CourseSwitcher course={course} />}
      </nav>
      <div className="top-bar-tools">
        {toggleStudyMode && <StudySwitch on={Boolean(studyMode)} toggle={toggleStudyMode} />}
        {toggleStudyMode && <span className="top-bar-divider" aria-hidden="true" />}
        <ThemeButton />
      </div>
    </header>
  );
}
