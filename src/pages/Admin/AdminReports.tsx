import { Link } from 'react-router';
import type { AdminReport } from '../../../shared/admin';
import { REPORT_KIND_NAMES, STRINGS, adminWaitingText } from '../../strings';
import { reportAddress, reportTime } from '../../utils/adminView';
import type { AdminChange } from '.';

// The reports, newest first: what was reported and where, as plain text, with a way to the
// question; each can be marked handled (or waiting again) and deleted.
export default function AdminReports({
  reports,
  waiting,
  change,
}: {
  reports: AdminReport[];
  waiting: number;
  change: AdminChange;
}) {
  return (
    <section className="admin-section" aria-labelledby="admin-reports">
      <h2 id="admin-reports">
        {STRINGS.adminReports}
        {waiting > 0 && <span className="admin-badge">{adminWaitingText(waiting)}</span>}
      </h2>
      {!reports.length && <p className="admin-quiet">{STRINGS.adminNoReports}</p>}
      <ul className="admin-reports">
        {reports.map((r) => (
          <li key={r.id} className={r.handled ? 'is-handled' : undefined}>
            <p className="admin-report-head">
              <Link to={reportAddress(r.course, r.question)}>
                {r.course}
                {r.question ? ` · ${r.question}` : ''}
              </Link>
              <span>{r.kind === 'message' ? STRINGS.adminMessage : REPORT_KIND_NAMES[r.kind]}</span>
              <span>{reportTime(r.createdAt)}</span>
              {r.handled && <span className="admin-handled">{STRINGS.adminHandled}</span>}
            </p>
            {r.text && <p className="admin-report-text">{r.text}</p>}
            <div className="admin-report-actions">
              <button
                type="button"
                className="settings-link"
                onClick={() =>
                  void change('POST', `/admin/reports/${r.id}`, { handled: !r.handled })
                }
              >
                {r.handled ? STRINGS.adminMarkWaiting : STRINGS.adminMarkHandled}
              </button>
              <button
                type="button"
                className="settings-link"
                onClick={() => void change('DELETE', `/admin/reports/${r.id}`)}
              >
                {STRINGS.adminDelete}
              </button>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
