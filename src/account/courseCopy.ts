import { sha256 } from '../../shared/hash';
import { readAccount } from './session';

// A signed-in student's own copy of the courses the server gave them, so a course they opened
// opens with no connection too (issue #28; DESIGN.md, "Course access"). The service worker
// keeps open courses only; these are kept here, one store per session, and go the moment the
// session does or the server refuses the course.

const PREFIX = 'pastpaper-courses-';

/** Named by the hash of the session, so no account ever reads what another one saved. */
const storeOf = async (token: string) => `${PREFIX}${(await sha256(token)).slice(0, 16)}`;

/** A browser that has no such storage, or refuses it, keeps no copy; the site works as before. */
async function quietly<T>(work: (stores: CacheStorage) => Promise<T>): Promise<T | undefined> {
  if (!('caches' in globalThis)) return undefined;
  try {
    return await work(globalThis.caches);
  } catch {
    return undefined;
  }
}

export const readCopy = (token: string, url: string): Promise<unknown> =>
  quietly(async (stores): Promise<unknown> => {
    const name = await storeOf(token);
    if (!(await stores.has(name))) return undefined;
    const saved = await (await stores.open(name)).match(url);
    return saved?.json();
  });

/** Keeps a course for the session it was given to, unless that session ended meanwhile. */
export async function saveCopy(token: string, url: string, body: unknown): Promise<void> {
  const current = () => readAccount()?.token === token;
  if (!current()) return;
  await quietly(async (stores) =>
    (await stores.open(await storeOf(token))).put(url, new Response(JSON.stringify(body))),
  );
  if (!current()) await dropCopies();
}

/** One course, which the server no longer gives. */
export const dropCopy = (token: string, url: string): Promise<unknown> =>
  quietly(async (stores) => (await stores.open(await storeOf(token))).delete(url));

/** Every copy but those of the courses still open to the session, by their addresses. */
export const keepOnly = (token: string, open: ReadonlySet<string>): Promise<unknown> =>
  quietly(async (stores) => {
    const store = await stores.open(await storeOf(token));
    for (const { url } of await store.keys()) if (!open.has(url)) await store.delete(url);
  });

/** Every copy of every session: signed out, or the session refused. */
export const dropCopies = (): Promise<unknown> =>
  quietly(async (stores) => {
    const names = (await stores.keys()).filter((name) => name.startsWith(PREFIX));
    await Promise.all(names.map((name) => stores.delete(name)));
  });
