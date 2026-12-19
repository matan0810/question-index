import { Link, useLocation } from 'react-router';
import type { Course } from '../../../courses/types';
import { STRINGS } from '../../../strings';
import CourseSwitcher from './CourseSwitcher';
import ShareButton from './ShareButton';
import Settings, { type SettingsProgress, type SettingsReserved } from '../Settings';
import { useAccount } from '../../../hooks/useAccount';
import SignIn from './SignIn';
import Icon from '../../ui/Icon';

interface Props {
  /** Absent on the course picker: the bar then has the brand and the settings only. */
  course?: Course;
  courseId?: string;
  progress?: SettingsProgress;
  /** In a course: opens the first-visit guide again. */
  showGuide?: () => void;
  reserved?: SettingsReserved;
}

// The mark is the site's own favicon, so the bar and the tab can never show two marks.
const MARK = `${import.meta.env.BASE_URL}favicon.svg`;

export default function TopBar({ course, courseId, progress, showGuide, reserved }: Props) {
  const account = useAccount();
  const onAdmin = useLocation().pathname === '/admin';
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
        {course && courseId && <ShareButton courseId={courseId} title={course.name} />}
        {!account && <SignIn />}
        <Settings
          {...(account ? { account } : {})}
          {...(progress ? { progress } : {})}
          {...(showGuide ? { showGuide } : {})}
          {...(reserved ? { reserved } : {})}
          {...(courseId ? { courseId } : {})}
        />
        {account?.admin && !onAdmin && (
          <Link
            to="/admin"
            className="icon-button"
            aria-label={STRINGS.adminLink}
            title={STRINGS.adminLink}
          >
            <Icon name="shield" size={19} />
          </Link>
        )}
      </div>
    </header>
  );
}
