import { useCallback, useEffect, useState } from 'react';
import { useNavigate } from 'react-router';
import { changeAdmin, loadAdmin } from '../../api/admin';
import Footer from '../../components/layout/Footer';
import LoadState from '../../components/layout/LoadState';
import TopBar from '../../components/layout/TopBar';
import Icon from '../../components/ui/Icon';
import type { AdminOverview } from '../../../shared/admin';
import type { Loaded } from '../../hooks/useLoaded';
import { STRINGS } from '../../strings';
import AdminCourse from './AdminCourse';
import AdminErrors from './AdminErrors';
import AdminReports from './AdminReports';
import AdminUses from './AdminUses';

/** A change the screen sends: its status comes back, and the screen reads everything again. */
export type AdminChange = (
  method: 'POST' | 'DELETE',
  path: string,
  body?: unknown,
) => Promise<number>;

// The admin screen (issue #26): counts, every course's access with its grants, and the
// reports, and the errors met on devices. The server checks the caller on every call; anyone else sees one line.
export default function Admin() {
  const navigate = useNavigate();
  // Back to where the admin came from; to the courses when the screen was opened at its address.
  const back = () => {
    const state: unknown = window.history.state;
    const idx = typeof state === 'object' && state !== null && 'idx' in state ? state.idx : 0;
    if (typeof idx === 'number' && idx > 0) void navigate(-1);
    else void navigate('/');
  };
  useEffect(() => {
    document.title = `${STRINGS.adminTitle} · ${STRINGS.brandName}`;
  }, []);
  // Read again after every change, keeping what is shown until the new copy comes in.
  const [overview, setOverview] = useState<AdminOverview | 'denied'>();
  const [unreached, setUnreached] = useState(false);
  const refresh = useCallback(
    () =>
      loadAdmin().then(
        (got) => {
          setOverview(got);
          setUnreached(false);
        },
        () => setUnreached(true),
      ),
    [],
  );
  useEffect(() => void refresh(), [refresh]);
  const loaded: Loaded<never> = unreached
    ? { state: 'failed', retry: () => void refresh() }
    : { state: 'loading' };
  const [failed, setFailed] = useState(false);
  const change: AdminChange = async (method, path, body) => {
    const status = await changeAdmin(method, path, body);
    setFailed(status === 0 || status >= 500);
    await refresh();
    return status;
  };
  return (
    <div className="home-page">
      <TopBar />
      <main className="admin">
        <div className="admin-head">
          <button
            type="button"
            className="icon-button admin-back"
            onClick={back}
            aria-label={STRINGS.adminBack}
            title={STRINGS.adminBack}
          >
            <Icon name="chevronStart" size={18} />
          </button>
          <h1>{STRINGS.adminTitle}</h1>
        </div>
        {!overview && <LoadState loaded={loaded} />}
        {overview === 'denied' && <p>{STRINGS.adminDenied}</p>}
        {failed && (
          <p className="admin-error" role="alert">
            {STRINGS.adminFailed}
          </p>
        )}
        {overview && overview !== 'denied' && (
          <>
            <dl className="admin-counts">
              {(
                [
                  [STRINGS.adminAccounts, overview.counts.accounts],
                  [STRINGS.adminActive, overview.counts.active],
                  [STRINGS.adminWaiting, overview.counts.waiting],
                ] as const
              ).map(([label, value]) => (
                <div key={label}>
                  <dt>{label}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
            <section className="admin-section" aria-labelledby="admin-courses">
              <h2 id="admin-courses">{STRINGS.adminCourses}</h2>
              <div className="admin-card">
                {overview.courses.map((course) => (
                  <AdminCourse key={course.id} course={course} change={change} />
                ))}
              </div>
            </section>
            {overview.uses && <AdminUses uses={overview.uses} courses={overview.courses} />}
            <AdminReports
              reports={overview.reports}
              waiting={overview.counts.waiting}
              change={change}
            />
            {overview.errors && (
              <AdminErrors
                errors={overview.errors}
                courseName={(id) => overview.courses.find((c) => c.id === id)?.name ?? id}
                change={change}
              />
            )}
          </>
        )}
      </main>
      <Footer />
    </div>
  );
}
