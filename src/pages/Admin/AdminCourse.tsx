import { useId, useState } from 'react';
import { ACCESS, WORDING_ACCESS, readAccountCode } from '../../../shared/access';
import type { AdminCourse as Course } from '../../../shared/admin';
import NativeSelect from '../../components/ui/NativeSelect';
import { ACCESS_NAMES, STRINGS, WORDING_ACCESS_NAMES } from '../../strings';
import type { AdminChange } from '.';

// One course on the admin screen: who sees it, who gets the papers' own wording, and the
// accounts let into it, each removable; a code pasted in lets one more in.
export default function AdminCourse({ course, change }: { course: Course; change: AdminChange }) {
  const id = useId();
  const [code, setCode] = useState('');
  const [problem, setProblem] = useState('');
  const path = `/admin/courses/${encodeURIComponent(course.id)}`;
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
      <div className="admin-settings">
        <label htmlFor={`${id}-access`}>{STRINGS.adminAccess}</label>
        <NativeSelect
          id={`${id}-access`}
          value={course.access}
          onChange={(e) => void change('POST', path, { access: e.target.value })}
        >
          {ACCESS.map((a) => (
            <option key={a} value={a}>
              {ACCESS_NAMES[a]}
            </option>
          ))}
        </NativeSelect>
        <label htmlFor={`${id}-wording`}>{STRINGS.adminWording}</label>
        <NativeSelect
          id={`${id}-wording`}
          value={course.wording}
          onChange={(e) => void change('POST', path, { wording: e.target.value })}
        >
          {WORDING_ACCESS.map((w) => (
            <option key={w} value={w}>
              {WORDING_ACCESS_NAMES[w]}
            </option>
          ))}
        </NativeSelect>
      </div>
      <h4>{STRINGS.adminGrants}</h4>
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
        <p className="admin-quiet">{STRINGS.adminNoGrants}</p>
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
      {problem && (
        <p className="admin-error" role="alert">
          {problem}
        </p>
      )}
    </article>
  );
}
