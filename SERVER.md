# Server

Pastpaper's server, following the standard in `SERVER.md` of `matan0810/project-template`
(Cloudflare; roles, limits and tests). The plan is issue #9: reports of mistakes now, then
Google sign-in, then syncing progress between devices. Each of the owner's sites has its own
server and its own sign-in; none depends on another.

## What runs

- **A Cloudflare Worker,** `pastpaper-api` (`worker/`), on the free plan, at a `workers.dev`
  address. It answers `GET /health` and `POST /reports`, and nothing else.
- **A D1 database,** `pastpaper` (`worker/migrations/`, append-only): the reports and the
  counters behind the rate limits.
- **What both ends check** lives in `shared/` (`report.ts`: the kinds, the caps, the parsing),
  so the site and the Worker run the same code. The Worker knows every real question from the
  site's own course data (`worker/src/questions.ts`): a report of anything else is refused.
  A message from "כתבו לנו" in the settings (kind `message`, `0002_course_messages.sql`) names
  a real course and no question.

## How it is deployed

`.github/workflows/deploy-worker.yml`, on a push to `master` that touches `worker/`,
`shared/` or the course data, and on demand: the checks, then the database found or created
by name (`scripts/ensure-d1.ts`), the migrations, the deploy, and a call to `/health`. It
skips itself until the repository has the secrets `CLOUDFLARE_API_TOKEN` (Workers Scripts and
D1, edit, on the owner's account) and `CLOUDFLARE_ACCOUNT_ID`. The site calls the Worker only
when the build is given its address, the repository variable `API_URL`.

Rollback: the previous deployment in the Cloudflare dashboard (Workers → `pastpaper-api` →
Deployments), from a phone.

## Reports

`.github/workflows/reports.yml`, once a day: the reports not yet delivered, read straight from
the database with the deploy's secrets (so the Worker has no admin address), become one issue
with a link to each exam, and are marked delivered. A report is deleted after 90 days.

## Locally

`npm run worker:dev` runs the Worker with a local database (apply the migrations first with
`npx wrangler d1 migrations apply DB --local --config worker/wrangler.jsonc`). The unit tests
run the Worker against Node's own SQLite with the real migrations (`worker/test/`).
