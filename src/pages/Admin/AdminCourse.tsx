import { useId, useState } from 'react';
import {
  ACCESS,
  WORDING_ACCESS,
  isAccess,
  isWordingAccess,
  readAccountCode,
} from '../../../shared/access';
import type { AdminCourse as Course } from '../../../shared/admin';
import NativeSelect from '../../components/ui/NativeSelect';
import { ACCESS_NAMES, STRINGS, WORDING_ACCESS_NAMES } from '../../strings';
import type { AdminChange } from '.';

// One course on the admin screen: who sees it, who gets the papers' own wording, and the
// accounts let into it, each removable; a code pasted in lets one more in. Who sees a course
// is too weighty to change by a slip of the finger: a choice is only a draft until "שמירה".
export default function AdminCourse({ course, change }: { course: Course; change: AdminChange }) {
  const id = useId();
  const [code, setCode] = useState('');
  const [problem, setProblem] = useState('');
  const path = `/admin/courses/${encodeURIComponent(course.id)}`;
  const [access, setAccess] = useState(course.access);
  const [wording, setWording] = useState(course.wording);
  const changed = access !== course.access || wording !== course.wording;
  // Grants matter only to a course open by invitation; one that still holds some shows them,
  // so none is forgotten when the course is opened wider.
  const grants = access === 'invited' || course.grants.length > 0;
  const undo = () => {
    setAccess(course.access);
    setWording(course.wording);
  };
  const save = async () => {
    const status = await change('POST', path, { access, wording });
    if (status !== 204) undo();
  };
  const grant = async () => {
    const read = readAccountCode(code);
    if (!read) return setProblem(STRINGS.adminGrantBad);
    const status = await change('POST', '/admin/grants', { course: course.id, code: read });
    setProblem(
      status === 404 ? STRINGS.adminGrantMissing : status === 400 ? STRINGS.adminGrantBad : '',
    );
    if (status === 204) setCode('');
  };
  return (
    <article className="admin-course">
      <h3>{course.name}</h3>
      <div className="admin-field">
        <label htmlFor={`${id}-access`}>{STRINGS.adminAccess}</label>
        <NativeSelect
          id={`${id}-access`}
          value={access}
          onChange={(e) => isAccess(e.target.value) && setAccess(e.target.value)}
        >
          {ACCESS.map((a) => (
            <option key={a} value={a}>
              {ACCESS_NAMES[a]}
            </option>
          ))}
        </NativeSelect>
      </div>
      <div className="admin-field">
        <label htmlFor={`${id}-wording`}>{STRINGS.adminWording}</label>
        <NativeSelect
          id={`${id}-wording`}
          value={wording}
          onChange={(e) => isWordingAccess(e.target.value) && setWording(e.target.value)}
        >
          {WORDING_ACCESS.map((w) => (
            <option key={w} value={w}>
              {WORDING_ACCESS_NAMES[w]}
            </option>
          ))}
        </NativeSelect>
      </div>
      {changed && (
        <div className="admin-save">
          <button type="button" className="admin-save-cancel" onClick={undo}>
            {STRINGS.cancel}
          </button>
          <button type="button" className="admin-save-go" onClick={() => void save()}>
            {STRINGS.adminSave}
          </button>
        </div>
      )}
      {grants && (
        <>
          <div className="admin-grant-line">
            <span className="admin-grant-label">{STRINGS.adminGrants}</span>
            {course.grants.length ? (
              <ul className="admin-grants">
                {course.grants.map((g) => (
                  <li key={g}>
                    <code dir="ltr">{g}</code>
                    <button
                      type="button"
                      className="settings-link"
                      onClick={() =>
                        void change('DELETE', '/admin/grants', { course: course.id, code: g })
                      }
                    >
                      {STRINGS.adminGrantRemove}
                    </button>
                  </li>
                ))}
              </ul>
            ) : (
              <span className="admin-quiet">{STRINGS.adminNoGrants}</span>
            )}
            <form
              className="admin-grant-form"
              onSubmit={(e) => {
                e.preventDefault();
                void grant();
              }}
            >
              <input
                aria-label={STRINGS.accountCode}
                placeholder="0000-0000-0000"
                dir="ltr"
                value={code}
                maxLength={40}
                onChange={(e) => setCode(e.target.value)}
              />
              <button type="submit">{STRINGS.adminGrantAdd}</button>
            </form>
          </div>
          {problem && (
            <p className="admin-error" role="alert">
              {problem}
            </p>
          )}
        </>
      )}
    </article>
  );
}
