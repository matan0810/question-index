import { useState } from 'react';
import type { AdminError } from '../../../shared/errorReport';
import { STRINGS, errorDevicesText, errorScreenText, errorsAllText } from '../../strings';
import { commonErrors, reportTime } from '../../utils/adminView';
import type { AdminChange } from '.';

interface Props {
  errors: AdminError[];
  courseName: (id: string) => string;
  change: AdminChange;
}

// The errors met on students' devices, the last first, each once with how many met it. One
// device alone is more often that device's trouble than the site's, so those wait behind a
// button.
export default function AdminErrors({ errors, courseName, change }: Props) {
  const [all, setAll] = useState(false);
  const common = commonErrors(errors);
  const rest = errors.length - common.length;
  const shown = all ? errors : common;
  return (
    <section className="admin-section" aria-labelledby="admin-errors">
      <h2 id="admin-errors">{STRINGS.adminErrors}</h2>
      {!shown.length && <p className="admin-quiet">{STRINGS.adminNoErrors}</p>}
      <ul className="admin-reports">
        {shown.map((e) => (
          <li key={e.id}>
            <p className="admin-report-head">
              <b>{errorDevicesText(e.devices)}</b>
              {e.crash && <span className="admin-crash">{STRINGS.adminCrash}</span>}
              <span>{errorScreenText(e.screen, courseName)}</span>
              <span>{reportTime(e.lastAt)}</span>
            </p>
            <p className="admin-error-text" dir="ltr">
              {e.message}
            </p>
            <p className="admin-error-where" dir="ltr">
              {`v${e.version} · ${e.browsers} · ${e.file}:${e.at}`}
            </p>
            <div className="admin-report-actions">
              <button
                type="button"
                className="settings-link"
                onClick={() => void change('DELETE', `/admin/errors/${e.id}`)}
              >
                {STRINGS.adminDelete}
              </button>
            </div>
          </li>
        ))}
      </ul>
      {rest > 0 && (
        <button type="button" className="settings-link admin-more" onClick={() => setAll(!all)}>
          {all ? STRINGS.adminErrorsFew : errorsAllText(rest)}
        </button>
      )}
    </section>
  );
}
