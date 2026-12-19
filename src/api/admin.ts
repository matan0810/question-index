import { parseAdminOverview, type AdminOverview } from '../../shared/admin';
import { readAccount } from '../account/session';
import { API_ORIGIN } from './server';

// The admin screen's calls (SERVER.md, "Admin"), with the session. The server decides who is
// an admin; the screen only shows what it answers.

async function send(method: string, path: string, body?: unknown): Promise<Response> {
  const token = readAccount()?.token ?? '';
  return fetch(`${API_ORIGIN}${path}`, {
    method,
    headers: {
      Authorization: `Bearer ${token}`,
      ...(body === undefined ? {} : { 'Content-Type': 'application/json' }),
    },
    ...(body === undefined ? {} : { body: JSON.stringify(body) }),
    credentials: 'omit',
    referrerPolicy: 'no-referrer',
  });
}

/** Everything the screen shows, or `denied` for anyone but an admin. */
export async function loadAdmin(): Promise<AdminOverview | 'denied'> {
  const answer = await send('GET', '/admin');
  if (answer.status === 401 || answer.status === 403) return 'denied';
  if (!answer.ok) throw new Error(`HTTP ${answer.status}`);
  return parseAdminOverview(await answer.json());
}

/** A change; its status, or 0 when the server could not be reached. */
export const changeAdmin = (method: 'POST' | 'DELETE', path: string, body?: unknown) =>
  send(method, path, body).then(
    (answer) => answer.status,
    () => 0,
  );
