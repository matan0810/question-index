/**
 * What the admin screen reads and sends (`GET /admin` and its changes, SERVER.md, "Admin"):
 * counts, the courses' access settings and grants, and the reports. Counts only, nothing
 * about a person: an account appears as its code alone, and only where it was granted access.
 */
import { ACCESS, ACCOUNT_CODE, WORDING_ACCESS, type Access, type WordingAccess } from './access.ts';
import { bool, list, num, oneOf, shape, str, type Read } from './check.ts';
import { ADMIN_ERRORS_MAX, readAdminError, type AdminError } from './errorReport.ts';
import { ADMIN_USES_MAX, readAdminUse, type AdminUse } from './usage.ts';
import { REPORT_KINDS, REPORT_TEXT_MAX, type ReportKind } from './report.ts';

export interface AdminCounts {
  accounts: number;
  /** Accounts used in the last 30 days. */
  active: number;
  /** Reports not marked handled. */
  waiting: number;
}

export interface AdminCourse {
  id: string;
  name: string;
  access: Access;
  wording: WordingAccess;
  /** The codes of the accounts let into the course. */
  grants: string[];
}

export interface AdminReport {
  id: number;
  course: string;
  question: string;
  kind: ReportKind;
  text: string;
  createdAt: number;
  handled: boolean;
}

export interface AdminOverview {
  counts: AdminCounts;
  courses: AdminCourse[];
  reports: AdminReport[];
  /** Errors met on students' devices; an older Worker sends none. */
  errors?: AdminError[];
  /** How much the site is used; an older Worker sends none. */
  uses?: AdminUse[];
}

/** The newest reports the screen lists; older ones wait for their deletion at 90 days. */
export const ADMIN_REPORTS_MAX = 500;
/** The accounts one course may be granted to. */
export const GRANTS_MAX = 1_000;

/** A day's count, a time or an id: a whole number that is not negative. */
const whole = num({ min: 0, max: Number.MAX_SAFE_INTEGER, int: true });

const counts: Read<AdminCounts> = shape<AdminCounts>(
  { accounts: whole, active: whole, waiting: whole },
  {},
);
const course: Read<AdminCourse> = shape<AdminCourse>(
  {
    id: str({ max: 32 }),
    name: str({ max: 200 }),
    access: oneOf(...ACCESS),
    wording: oneOf(...WORDING_ACCESS),
    grants: list(str({ pattern: ACCOUNT_CODE }), { max: GRANTS_MAX }),
  },
  {},
);
const report: Read<AdminReport> = shape<AdminReport>(
  {
    id: whole,
    course: str({ max: 32 }),
    question: str({ max: 200 }),
    kind: oneOf(...REPORT_KINDS),
    text: str({ max: REPORT_TEXT_MAX }),
    createdAt: whole,
    handled: bool,
  },
  {},
);

/** Reads the Worker's answer to `GET /admin`. Throws a `DataError` on a fault. */
export const parseAdminOverview: (value: unknown) => AdminOverview = (value) =>
  shape<AdminOverview>(
    {
      counts,
      courses: list(course, { max: 500 }),
      reports: list(report, { max: ADMIN_REPORTS_MAX }),
    },
    {
      errors: list(readAdminError, { max: ADMIN_ERRORS_MAX }),
      uses: list(readAdminUse, { max: ADMIN_USES_MAX }),
    },
  )(value, '');
