import type { Exam } from '../courses/types';
import { examsNewestFirst } from './examTime';

/**
 * Exams kept for a simulation, a real practice exam at the end: the study plan never picks a
 * question from them, and the rest of the site lists them tagged, their questions covered
 * until the student shows them, or leaves them out when the student asks. By default the
 * newest few; the student may choose how many, or which.
 */

/** How many of the newest exams are kept by default. */
export const RESERVED_DEFAULT = 2;
/** The counts offered in the settings ("none" to 3). */
export const RESERVED_CHOICES = [0, 1, 2, 3] as const;
/** A hand-picked list holds at most this many exams. */
export const MAX_RESERVED = 50;

/** What is saved; nothing set means the default. */
export interface ReservedSetting {
  /** How many of the newest. */
  count?: number;
  /** The exams chosen by hand, in place of the newest. */
  codes?: string[];
  /** Leave them out of the exams and the questions: the default, so only older saves say it. */
  hide?: boolean;
  /** List them openly, only tagged, their questions not covered. Never with `hide`. */
  open?: boolean;
  /** List them tagged, their questions covered until shown. Never with `hide` or `open`. */
  cover?: boolean;
  /**
   * None kept because the study plan is for part of the course, not by the student's choice:
   * a plan for the whole course brings the default back (`settingForScope`). Only with a
   * count of 0.
   */
  midterm?: boolean;
}

/** How the lists show the reserved exams. */
export type ReservedView = 'covered' | 'hidden' | 'open';

const VIEWS: readonly ReservedView[] = ['hidden', 'covered', 'open'];

/**
 * The Questions tab's own view of the reserved exams, from its address (`reserved=<view>`, or
 * the old `hideReserved=1` of the study plan's links), for this view alone; '' follows the
 * settings, which stay the default.
 */
export const reservedViewParam = (value: string | null, hideOld: boolean): ReservedView | '' =>
  VIEWS.find((v) => v === value) ?? (hideOld ? 'hidden' : '');

/** The view a setting asks for: left out unless it says otherwise (the owner, 2026-12-12). */
export const reservedView = (setting: ReservedSetting | null): ReservedView =>
  setting?.hide ? 'hidden' : setting?.open ? 'open' : setting?.cover ? 'covered' : 'hidden';

/** The setting's part that keeps a view, to carry over when the exams kept change. */
export const viewSetting = (view: ReservedView): Pick<ReservedSetting, 'open' | 'cover'> =>
  view === 'open' ? { open: true } : view === 'covered' ? { cover: true } : {};

/** The codes kept clean under a setting; codes the course no longer has are dropped. */
export function reservedCodes(exams: readonly Exam[], setting: ReservedSetting | null): string[] {
  if (setting?.codes) {
    const known = new Set(exams.map((e) => e.code));
    return setting.codes.filter((c) => known.has(c));
  }
  const count = setting?.count ?? RESERVED_DEFAULT;
  return examsNewestFirst(exams)
    .slice(0, count)
    .map((e) => e.code);
}

/**
 * What a study plan for part of the course (`part`) or the whole of it makes of the setting:
 * a midterm keeps no exam aside, the whole course the default again; what the student chose
 * stays. Undefined leaves the setting as it is.
 */
export function settingForScope(
  setting: ReservedSetting | null,
  part: boolean,
): ReservedSetting | undefined {
  const chosen = setting?.codes !== undefined || (setting?.count !== undefined && !setting.midterm);
  if (chosen) return undefined;
  const view = viewSetting(reservedView(setting));
  if (part) return setting?.midterm ? undefined : { count: 0, midterm: true, ...view };
  return setting?.midterm ? view : undefined;
}

const isChoice = (value: unknown): value is number =>
  typeof value === 'number' && (RESERVED_CHOICES as readonly number[]).includes(value);

/** Reads a saved setting back; anything else means the default. */
export function parseReservedSetting(value: unknown): ReservedSetting | undefined {
  if (typeof value !== 'object' || value === null) return undefined;
  const hide =
    Reflect.get(value, 'hide') === true
      ? { hide: true }
      : Reflect.get(value, 'open') === true
        ? { open: true }
        : Reflect.get(value, 'cover') === true
          ? { cover: true }
          : {};
  const count: unknown = Reflect.get(value, 'count');
  if (isChoice(count))
    return {
      count,
      ...hide,
      ...(count === 0 && Reflect.get(value, 'midterm') === true && { midterm: true }),
    };
  const codes: unknown = Reflect.get(value, 'codes');
  if (Array.isArray(codes)) {
    const valid = codes.filter((c): c is string => typeof c === 'string' && c.length <= 64);
    return { codes: [...new Set(valid)].slice(0, MAX_RESERVED), ...hide };
  }
  return Object.keys(hide).length ? hide : undefined;
}

/** The exam code a question key starts with (`<exam code>__<question id>`). */
export function examOfKey(key: string): string {
  const end = key.indexOf('__');
  return end < 0 ? key : key.slice(0, end);
}

/** An exam as the settings offer it to keep for a simulation. */
export interface PickExam {
  code: string;
  year: number;
  /** Its session, as shown: "מועד ב". */
  session: string;
  semester: string;
  /** Its full name, and its day when known. */
  name: string;
  date: string;
}

export interface PickYear {
  year: number;
  exams: { code: string; label: string; title: string }[];
}

/**
 * The exams to pick from as a row per year, in the order given (the newest first). Each is
 * named by its session, with its semester only where the year has that session twice, and
 * numbered where two are alike even so.
 */
export function pickByYear(exams: readonly PickExam[]): PickYear[] {
  const rows: PickYear[] = [];
  for (const e of exams) {
    const twice = exams.some((o) => o !== e && o.year === e.year && o.session === e.session);
    const label = twice && e.semester ? `${e.session} · ${e.semester}` : e.session;
    const title = e.date ? `${e.name} · ${e.date}` : e.name;
    const row = rows.find((r) => r.year === e.year);
    if (row) row.exams.push({ code: e.code, label, title });
    else rows.push({ year: e.year, exams: [{ code: e.code, label, title }] });
  }
  // Two of a year alike even so (forms of one session) are numbered in their order.
  for (const row of rows) {
    const seen = new Map<string, number>();
    const alike = row.exams.map((x) => row.exams.filter((o) => o.label === x.label).length);
    for (const [i, x] of row.exams.entries()) {
      if ((alike[i] ?? 0) < 2) continue;
      const n = (seen.get(x.label) ?? 0) + 1;
      seen.set(x.label, n);
      x.label = `${x.label} (${n})`;
    }
  }
  return rows;
}
