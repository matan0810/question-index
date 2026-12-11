import type { Env } from './env';
import { corsHeaders, guard, HttpError, json } from './http';
import { createReport } from './reports';

/** The service's name, as the health address reports it. */
export const SERVICE = 'pastpaper-api';

type Handler = (request: Request, env: Env) => Promise<Response>;

/** Every address the API answers; anything else is a 404: deny by default. */
const ROUTES: [method: string, path: string, run: Handler][] = [
  ['GET', '/health', async () => json({ ok: true, service: SERVICE })],
  ['POST', '/reports', createReport],
];

async function route(request: Request, env: Env): Promise<Response> {
  const { pathname } = new URL(request.url);
  const here = ROUTES.filter(([, path]) => path === pathname);
  const run = here.find(([method]) => method === request.method)?.[2];
  if (run) return run(request, env);
  throw here.length ? new HttpError(405, 'Method not allowed') : new HttpError(404, 'Not found');
}

/**
 * Every request: preflight, the router inside `guard`, CORS for the site's own origin, and
 * one log line (method, path and status: no address, no header, no body).
 */
export async function handle(request: Request, env: Env): Promise<Response> {
  const cors = corsHeaders(request, env);
  const answer =
    request.method === 'OPTIONS'
      ? new Response(null, { status: 204, headers: cors })
      : await guard(() => route(request, env));
  for (const [name, value] of Object.entries(cors)) answer.headers.set(name, value);
  const known = ROUTES.some(([, path]) => path === new URL(request.url).pathname);
  console.log(request.method, known ? new URL(request.url).pathname : '(other)', answer.status);
  return answer;
}
