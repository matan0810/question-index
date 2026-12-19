import { useId } from 'react';
import { Link, useSearchParams } from 'react-router';
import type { Course } from '../../../courses/types';
import { courseColor } from '../../../courses/index';
import { useCourseList } from '../../../hooks/useCourseList';
import { usePopover } from '../../../hooks/usePopover';
import { STRINGS } from '../../../strings';
import { courseAddress } from '../../../utils/coursePage';
import Icon from '../../ui/Icon';

// The current course, which opens to every course; another one opens on the same tab. The
// home page, with every course, is a quieter link under the list.
export default function CourseSwitcher({ course }: { course: Course }) {
  const { open, setOpen, root, button } = usePopover<HTMLDivElement>();
  const [params] = useSearchParams();
  const menuId = useId();
  const tab = params.get('tab');
  const loaded = useCourseList();
  const courses = loaded.state === 'ready' ? loaded.value : [];
  return (
    <div className="course-switcher" ref={root}>
      <button
        ref={button}
        type="button"
        className="course-switcher-button"
        aria-expanded={open}
        aria-controls={menuId}
        aria-label={`${course.shortName}: ${STRINGS.switchCourse}`}
        onClick={() => setOpen(!open)}
      >
        <Icon name="book" size={16} className="course-switcher-book" />
        <span>{course.shortName}</span>
        <Icon name="chevronDown" size={15} className="course-switcher-caret" />
      </button>
      {open && (
        <div className="course-switcher-menu" id={menuId}>
          <ul>
            {courses.map((c) => {
              const current = c.course.number === course.number;
              return (
                <li key={c.id}>
                  <Link
                    to={courseAddress(c.id, tab)}
                    aria-current={current ? 'page' : undefined}
                    onClick={() => setOpen(false)}
                  >
                    <i style={{ background: courseColor(c) }} aria-hidden="true" />
                    <span>{c.course.name}</span>
                    {current && <Icon name="check" size={15} />}
                    {c.lock && <Icon name="lock" size={14} className="course-switcher-lock" />}
                  </Link>
                </li>
              );
            })}
          </ul>
          <Link to="/" className="course-switcher-home" onClick={() => setOpen(false)}>
            {STRINGS.allCourses}
            <Icon name="chevronEnd" size={14} />
          </Link>
        </div>
      )}
    </div>
  );
}
