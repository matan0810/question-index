/**
 * Who may open a course and how much of its wording they get (DESIGN.md, "Course access"),
 * decided by the Worker for every request and shown by the site. Each course has two
 * settings, kept in the database and changed from the admin screen.
 */

/** Who may open the course. */
export const ACCESS = ['public', 'signed-in', 'invited', 'closed'] as const;
export type Access = (typeof ACCESS)[number];

/** Who gets the papers' own wording; everyone else gets the summaries only. */
export const WORDING_ACCESS = ['full', 'summary', 'signed-in'] as const;
export type WordingAccess = (typeof WORDING_ACCESS)[number];

export const isAccess = (value: unknown): value is Access =>
  ACCESS.some((access) => access === value);
export const isWordingAccess = (value: unknown): value is WordingAccess =>
  WORDING_ACCESS.some((wording) => wording === value);

/** Who is asking: from their session, if any. */
export interface Caller {
  signedIn: boolean;
  /** The owner let this account into the course. */
  granted: boolean;
  admin: boolean;
}

/** Why a course will not open: sign in first, or ask the owner for access. */
export type Lock = 'sign-in' | 'grant';
export const isLock = (value: unknown): value is Lock => value === 'sign-in' || value === 'grant';

/**
 * What a caller gets of a course: `open`, a lock, or `hidden` (a closed course, which only
 * the admin sees). A guest is asked to sign in before being asked for access.
 */
export function courseAccess(access: Access, caller: Caller): 'open' | Lock | 'hidden' {
  if (caller.admin || access === 'public') return 'open';
  if (access === 'closed') return 'hidden';
  if (!caller.signedIn) return 'sign-in';
  return access === 'signed-in' || caller.granted ? 'open' : 'grant';
}

/** Whether the caller gets the papers' own wording of a course they may open. */
export const fullWording = (wording: WordingAccess, caller: Caller): boolean =>
  caller.admin || wording === 'full' || (wording === 'signed-in' && caller.signedIn);

/**
 * The code a student sends the owner to be let into a private course: the first 12 hex
 * digits of their stored id, which is already a keyed hash. It names an account to the owner
 * and to nobody else, and opens nothing by itself.
 */
export const ACCOUNT_CODE = /^[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}$/;

export function accountCode(userId: string): string {
  const hex = userId.slice(0, 12);
  return `${hex.slice(0, 4)}-${hex.slice(4, 8)}-${hex.slice(8, 12)}`;
}

/** A code as the owner may paste it (spaces, capitals, no dashes), or undefined. */
export function readAccountCode(value: unknown): string | undefined {
  if (typeof value !== 'string' || value.length > 40) return undefined;
  const hex = value.toLowerCase().replace(/[\s-]/g, '');
  return /^[0-9a-f]{12}$/.test(hex) ? accountCode(hex) : undefined;
}
