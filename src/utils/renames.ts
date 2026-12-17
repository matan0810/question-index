import type { Renamed } from '../courses/types';
import { FORMATS, OLD_CLOSED_FORMAT } from './questionSearch';

// When a course's exam codes, topics or question types are renamed, what a student saved and
// the addresses they shared still name the old ones. These turn every old name into its new
// one. A new name never equals an old one (a test checks), so running them again changes
// nothing, and they run on every start.

/**
 * The new name of an exam code, a question key (`<code>__<id>`, renamed whole or by its exam's
 * code), a topic or a type.
 */
export function renamer(renamed: Renamed): (name: string) => string {
  const exams = new Map(Object.entries(renamed.exams ?? {}));
  const names = new Map([
    ...Object.entries(renamed.questions ?? {}),
    ...Object.entries(renamed.topics ?? {}),
    ...Object.entries(renamed.types ?? {}),
    ...exams,
  ]);
  return (name) => {
    const whole = names.get(name);
    if (whole !== undefined) return whole;
    const cut = name.indexOf('__');
    const code = cut > 0 ? exams.get(name.slice(0, cut)) : undefined;
    return code === undefined ? name : `${code}${name.slice(cut)}`;
  };
}

/**
 * A saved value with every name in it renamed: strings, and the keys of objects. When an old
 * key and its new one are both there, the new one's value is kept; a list of names that a rename
 * merged keeps each name once.
 */
export function renameValue(value: unknown, rename: (name: string) => string): unknown {
  if (typeof value === 'string') return rename(value);
  if (Array.isArray(value)) {
    const items = value.map((item) => renameValue(item, rename));
    const merged = items.some((item, i) => item !== value[i]);
    return merged && items.every((item) => typeof item === 'string') ? [...new Set(items)] : items;
  }
  if (typeof value !== 'object' || value === null) return value;
  const entries = Object.entries(value);
  const out: Record<string, unknown> = {};
  // Keys already under their new name first, so an old key never overwrites them.
  for (const [key, item] of entries) if (rename(key) === key) out[key] = renameValue(item, rename);
  for (const [key, item] of entries) {
    const now = rename(key);
    if (now !== key && !(now in out)) out[now] = renameValue(item, rename);
  }
  return out;
}

export interface RenameStore {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
}

/** Renames the names inside each saved value of `keys`; a value that is not JSON is left alone. */
export function renameSaved(
  store: RenameStore,
  keys: readonly string[],
  rename: (name: string) => string,
): void {
  for (const key of keys) {
    const raw = store.getItem(key);
    if (raw === null) continue;
    let value: unknown;
    try {
      value = JSON.parse(raw);
    } catch {
      continue;
    }
    const next = JSON.stringify(renameValue(value, rename));
    if (next !== JSON.stringify(value)) store.setItem(key, next);
  }
}

/**
 * An address (the part after `#`) with the old names in its query renamed, for the course it
 * opens; null when nothing changes. `renamedOf` gives a course's renames by its id.
 */
export function renameAddress(
  hash: string,
  renamedOf: (courseId: string) => Renamed | undefined,
): string | null {
  const match = /^#\/course\/([^/?]+)\?(.*)$/.exec(hash);
  if (!match) return null;
  const [, courseId = '', query = ''] = match;
  const renamed = renamedOf(decodeURIComponent(courseId));
  if (!renamed) return null;
  const rename = renamer(renamed);
  const params = new URLSearchParams(query);
  let changed = false;
  for (const [key, value] of [...params]) {
    const next = value
      .split(',')
      .map((part) => rename(part))
      .join(',');
    if (next !== value) {
      params.set(key, next);
      changed = true;
    }
  }
  // A type that became an answer format moves from the type filter to the format filter.
  const formats = new Map(Object.entries(renamed.typeFormats ?? {}));
  const types = (params.get('type') ?? '').split(',').filter(Boolean);
  const moved = types.flatMap((t) => formats.get(t) ?? []);
  if (moved.length) {
    const kept = types.filter((t) => !formats.has(t));
    if (kept.length) params.set('type', kept.join(','));
    else params.delete('type');
    const had = (params.get('format') ?? '').split(',').filter(Boolean);
    params.set('format', [...new Set([...had, ...moved])].join(','));
    changed = true;
  }
  // The format filter of old releases had one closed form; it stands for every closed one now.
  const asked = (params.get('format') ?? '').split(',').filter(Boolean);
  if (asked.includes(OLD_CLOSED_FORMAT)) {
    const closed = FORMATS.filter((f) => f !== 'open');
    const next = asked.flatMap((f) => (f === OLD_CLOSED_FORMAT ? closed : [f]));
    params.set('format', [...new Set(next)].join(','));
    changed = true;
  }
  return changed ? `#/course/${courseId}?${params.toString()}` : null;
}
