# Server

Pastpaper's server, following the standard in `SERVER.md` of `matan0810/project-template`
(Cloudflare; roles, limits and tests). The plan is issue #9: reports of mistakes now, then
Google sign-in, then syncing progress between devices. Each of the owner's sites has its own
server and its own sign-in; none depends on another.

## What runs

- **A Cloudflare Worker,** `pastpaper-api` (`worker/`), on the free plan, at a `workers.dev`
  address. It answers `GET /health`, `POST /reports`, `GET /courses` and
  `GET /courses/<id>`, and nothing else.
- **A D1 database,** `pastpaper` (`worker/migrations/`, append-only): the courses, the
  reports and the counters behind the rate limits.
- **What both ends check** lives in `shared/` (`report.ts`: the kinds, the caps, the parsing),
  so the site and the Worker run the same code. The Worker knows every real question from the
  published courses (`question_keys`): a report of anything else is refused.
  A message from "כתבו לנו" in the settings (kind `message`, `0002_course_messages.sql`) names
  a real course and no question.

## The courses

The course data is written in the exam loader's repository (`matan0810/paperfetch`,
`courses/`), where the exams are entered from their PDFs. A push there runs its Publish
workflow: the courses become documents (`shared/courseDoc.ts`), are checked by the shared
rules, and `scripts/publish-courses.ts` turns them into SQL (`worker/publish.ts`) applied to
the database with the same Cloudflare token as the deploy. So the Worker has no address that
writes courses.

- A course is kept as one JSON document, without the answers and the notes for whoever enters
  exams, in slices of 30,000 characters (`course_pieces`): a D1 statement is at most 100 KB.
- A publish writes a new version beside the old one and switches each course to it last, then
  removes the old version and any course it did not name. A reader never sees half of one.
- `GET /courses` is the list for the home page (each course's `CourseSummary`), `GET
/courses/<id>` the whole document, with its SHA-256 as an ETag: an unchanged copy costs a 304. Both may be cached for a minute.

## How it is deployed

`.github/workflows/deploy-worker.yml`, on a push to `master` that touches `worker/` or
`shared/`, and on demand: the checks, then the database found or created
by name (`scripts/ensure-d1.ts`), the migrations, the deploy, and a call to `/health`. It
skips itself until the repository has the secrets `CLOUDFLARE_API_TOKEN` (Workers Scripts and
D1, edit, on the owner's account) and `CLOUDFLARE_ACCOUNT_ID`. The site's address for the
Worker is `api` in `package.json` (a build for a local Worker takes `API_URL` instead); the
repository variable `API_URL` is no longer read and may be deleted.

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
