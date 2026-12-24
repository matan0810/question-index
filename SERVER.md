# Server

Pastpaper's server, following the standard in `SERVER.md` of `matan0810/project-template`
(Cloudflare; roles, limits and tests). The plan is issue #9: reports of mistakes now, then
Google sign-in, then syncing progress between devices. Each of the owner's sites has its own
server and its own sign-in; none depends on another.

## What runs

- **A Cloudflare Worker,** `pastpaper-api` (`worker/`), on the free plan, at a `workers.dev`
  address. It answers `GET /health`, `POST /reports`, `POST /errors`, `POST /uses`, `GET /courses`,
  `GET /courses/<id>`, the sign-in (`GET /auth/google`, `GET /auth/google/callback`,
  `POST` and `DELETE /auth/session`), the account's code (`GET /me`), a student's progress (`GET`, `POST`,
  `DELETE /me/data`), the deletion of their account (`DELETE /me`) and the admin's routes
  (`/admin`, below), and nothing else. Every ten minutes its schedule deletes what
  has had its time (below, "Deletion on time").
- **A D1 database,** `pastpaper` (`worker/migrations/`, append-only): the courses, the
  reports, the accounts, sessions and progress (`0004_accounts.sql`, `0005_cleanup.sql`), the
  courses' access and grants (`0006_access.sql`, `0007_signed_in.sql`) and the counters behind the rate limits.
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
- Each course is also written as a copy with the summaries only (version `<version>-summary`),
  so a caller who may not see the wording costs no work at request time (the free plan's 10 ms).
  Until a course is published again after `0006_access.sql`, it has none, and such a caller
  gets 503.
- `GET /courses` is the list for the home page (each course's `CourseSummary`; a locked one as
  its id, name, colour and lock; a closed one left out), `GET /courses/<id>` the whole document,
  with its SHA-256 as an ETag, which the site may read and send back: an unchanged copy costs a 304. A public course may be cached for
  a minute; the list and every other course are `private, no-store`.
- **Access** (DESIGN.md, "Course access") is checked from the session before anything else:
  401 for a guest, 403 without a grant, 404 for a closed course. Publishing never touches
  `access` or `wording`; a new course starts `signed-in`.

## Accounts

Sign-in with Google only (DESIGN.md, "Account"; SECURITY.md for what is kept), by the
owner's one method for every site (the template's `SERVER.md`, part 2, "Sign-in"):

1. "התחברות" on the site (`#/sign-in`) keeps a random secret in the browser and opens
   `GET /auth/google?back=<hash path>&device=<the secret's SHA-256>`. The Worker keeps a one-time
   state (its hash) and a PKCE verifier for 10 minutes and sends the browser to Google, with a
   nonce made from the state, asking for `openid profile`.
2. Google returns to `/auth/google/callback`. The Worker trades the code for an ID token with
   the client secret, checks it, makes the account (`HMAC(pepper, "google:" + sub)`), and sends
   the browser to the site's `#/signed-in/<code>`: a one-time code, good for two minutes. The
   first name is sealed inside the code (`worker/src/seal.ts`), so the server never keeps it.
3. The site sends the code and the secret to `POST /auth/session` and gets the session token (good for a
   year), the first name and the page to return to. The token never travels in an address.
   `DELETE /auth/session` signs out; `POST /auth/signout`, its old name, stays for pages still
   open from releases up to 1.19.
4. The site keeps the token and the name (`pastpaper:account`) and syncs with `/me/data`, the token as a Bearer.
   Every signed-in call marks the account's `last_seen_at`. "מחיקת ההתקדמות שלי" calls
   `DELETE /me/data`: the progress goes and the account stays. "מחיקת החשבון" calls
   `DELETE /me`: the account, its progress and all its sessions go in one batch.

**The pepper.** Every hash the Worker stores of something about a person (the account id, a
session token, a sign-in's state or code, an internet address in a rate-limit counter) is an
HMAC-SHA256 under the Worker secret `ACCOUNT_PEPPER`, so a short input cannot be found again
by trying them all. The deploy creates it, random, the first time and never replaces it: a new
one would make every account unreachable. It exists only in Cloudflare (Workers →
`pastpaper-api` → Settings → Variables and Secrets); nobody needs to know it. Without it the
Worker refuses sign-ins and reports rather than store a weak hash.

Without the secrets `GOOGLE_CLIENT_ID` and `GOOGLE_CLIENT_SECRET` the Worker answers a sign-in
by sending the student back with `error=unavailable`. The OAuth client is a "Web application"
in the Google Cloud console (APIs & Services → Credentials), with the one redirect address
`https://pastpaper-api.mey-apps.workers.dev/auth/google/callback`; its consent screen asks
for no sensitive scope, so it needs no Google review.

## How it is deployed

`.github/workflows/deploy-worker.yml`, on a push to `master` that touches `worker/` or
`shared/`, and on demand: the checks, then the database found or created
by name (`scripts/ensure-d1.ts`), the migrations, the deploy, and a call to `/health`. It
skips itself until the repository has the secrets `CLOUDFLARE_API_TOKEN` (Workers Scripts and
D1, edit, on the owner's account) and `CLOUDFLARE_ACCOUNT_ID`. When the repository also has
`GOOGLE_CLIENT_ID` and `GOOGLE_CLIENT_SECRET`, each deploy hands them to the Worker as its
secrets. Before the deploy it creates `ACCOUNT_PEPPER` if the Worker has none; if it cannot
read the Worker's list of secrets, it fails instead. The site's address for the
Worker is `api` in `package.json` (a build for a local Worker takes `API_URL` instead); the
repository variable `API_URL` is no longer read and may be deleted.

Rollback: the previous deployment in the Cloudflare dashboard (Workers → `pastpaper-api` →
Deployments), from a phone.

## Admin

The admin is any account whose code is in the GitHub Actions variable `ADMIN_USERS`
(Settings → Secrets and variables → Actions → Variables; codes like `0123-4567-89ab`, comma
separated). The deploy checks its characters and passes it to the Worker as a plain variable;
it is not a secret, since a code signs nobody in. After a change, run the Deploy Worker
workflow. Every admin route checks the session against it first and answers 401 or 403:

| Route                          | Does                                                                                    |
| ------------------------------ | --------------------------------------------------------------------------------------- |
| `GET /admin`                   | the counts, every course with its settings and grants, the reports, the errors, the use |
| `POST /admin/courses/<id>`     | sets `access` and/or `wording`                                                          |
| `POST`, `DELETE /admin/grants` | grants or removes a course for an account code                                          |
| `POST /admin/reports/<id>`     | marks a report handled or not                                                           |
| `DELETE /admin/reports/<id>`   | deletes a report                                                                        |
| `DELETE /admin/errors/<id>`    | deletes an error                                                                        |

### When the owner is away

What needs a person, and how another one takes it over. Nothing here is set up until the owner
picks someone.

| Runs by itself                                                                                    | Needs a person                                                                                    |
| ------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------- |
| The site and its server; sign-in; sync; deletions on time; the weekly check, which opens an issue | Letting accounts into a course; reading reports and errors; releases; a course published or fixed |

- **Course access, reports and errors:** a second admin. The person signs in on the site and sends
  the code from the settings ("החשבון"); the owner adds it, after a comma, to the variable
  [`ADMIN_USERS`](https://github.com/matan0810/question-index/settings/variables/actions) and runs
  [Deploy Worker](https://github.com/matan0810/question-index/actions/workflows/deploy-worker.yml)
  on `master`. An admin can do everything on the admin screen, for every course, and nothing outside
  it. Taking the code out and running it again ends it.
- **Rollback and releases:** a collaborator on the repository with write access, who can re-run a
  deploy from the Actions tab (CLAUDE.md, section 10).
- **Without anyone:** before a busy period, a course set to "מחוברים" instead of "בהרשאה בלבד"
  needs no access granted.

## Reports, errors and use

Errors on students' devices (`POST /errors`, `0009_errors.sql`, `shared/errorReport.ts`) are one row for
each message, file and version, with a count (DESIGN.md, "Errors on students' devices"); the admin
screen lists them.

Use (`POST /uses`, `0010_uses.sql`, `shared/usage.ts`) is one row for each day and thing counted,
with a sum (DESIGN.md, "Counting use").

Reports are read in the admin screen only (DESIGN.md, "Admin screen"); `delivered_at` now
means "handled". The daily issue in `matan0810/paperfetch` is gone.

## Deletion on time

The Worker's cron (`wrangler.jsonc`, every ten minutes) runs `worker/src/cleanup.ts`, so
nothing waits for a request or a person:

| What                        | Deleted                                     |
| --------------------------- | ------------------------------------------- |
| A report                    | 90 days after it was sent                   |
| An error from a device      | 90 days after it was first met              |
| A day's use                 | after 400 days                              |
| A rate-limit counter        | once its window (an hour, or a day) is over |
| A session                   | when it expires, a year after sign-in       |
| A sign-in under way         | 10 minutes after it began                   |
| A sign-in's one-time code   | when used, or 2 minutes after it was given  |
| An account, with all it has | after 24 months without a signed-in call    |
| A grant                     | with its account, or its course unpublished |

## Restoring the database

Cloudflare keeps the history of the database `pastpaper` by itself
([Time Travel](https://developers.cloudflare.com/d1/reference/time-travel/)): on the free plan it
can go back to any minute of the last 7 days. There is no other copy (issue #31). The commands
below follow Cloudflare's documentation and have not been run here yet.

**When.** Accounts, grants or progress were lost or damaged: a wrong deletion, a bug, a migration
gone wrong. Not for a site that is down (CLAUDE.md, section 10), and not for a wrong course: its
source is in `matan0810/paperfetch`, and
[Publish courses](https://github.com/matan0810/paperfetch/actions/workflows/publish.yml) writes it again.

**What it costs.** The whole database goes back, never one student. What was saved after the chosen
minute is lost from the server, and a device still signed in then takes the older progress. So pick
**the last minute before the damage**, not an earlier one.

**What it needs.** A computer with Node.js and the owner's Cloudflare login: the documentation gives
only a command, no button in the dashboard. Run the commands outside this repository's folder, whose
config has no database id.

1. **Stop the cause.** Run no deploy and no publishing until step 6. If the new Worker does the
   damage, roll it back first (above, "Rollback").
2. **Sign in, and look without changing anything.** The time carries Israel's offset: `+02:00` in
   winter, `+03:00` in summer.

   ```
   npx wrangler@4 login
   npx wrangler@4 d1 time-travel info pastpaper --timestamp="2026-12-24T14:05:00+02:00"
   ```

   It answers with a bookmark. An error means the minute is out of reach.

3. **Note who is there now,** to know afterwards who had asked to be deleted: in the
   [D1 page](https://dash.cloudflare.com/?to=/:account/workers/d1) → `pastpaper` → Console, or by a
   session with the Cloudflare connector. Keep the answer out of every repository.

   ```sql
   SELECT u.id, COUNT(d.name) AS saved FROM users u LEFT JOIN user_data d ON d.user = u.id GROUP BY u.id;
   ```

4. **Restore,** and answer `y`. It overwrites the database. Copy the bookmark it prints for undoing.

   ```
   npx wrangler@4 d1 time-travel restore pastpaper --timestamp="2026-12-24T14:05:00+02:00"
   ```

   To undo: `npx wrangler@4 d1 time-travel restore pastpaper --bookmark="<that bookmark>"`.

5. **Delete again whoever had asked for it.** Run the query of step 3 again. An account that is back
   but was missing from the first list, and that the damage did not remove, was deleted by its
   student: delete it from every table `forgetUsers` names (`worker/src/data.ts`). One whose `saved`
   was 0 and no longer is had its progress erased: delete its rows from `user_data`. When the damage
   itself removed accounts the lists cannot tell the two apart; the Worker's log shows how many
   `DELETE /me` and `DELETE /me/data` calls there were and when, for as long as Cloudflare keeps it.
   Then delete the saved lists.
6. **Bring the rest up to date.** Run
   [Deploy Worker](https://github.com/matan0810/question-index/actions/workflows/deploy-worker.yml)
   on `master` if a migration ran after the chosen minute (not while that migration is the cause: fix
   it first), and Publish courses if a course was published after it. Give or take back by hand the
   grants and course access changed since.
7. **Check.** `https://pastpaper-api.mey-apps.workers.dev/health` answers `"ok":true`; the site opens
   a course, signs in and shows the admin screen. A student who signed in after the chosen minute is
   signed out once and signs in again; what their device holds joins the account.

**The database itself was deleted.** Do not run Deploy Worker or Publish courses: finding none, the
deploy would create an empty one under the same name. Within 7 days it can be brought back, with its
id, by `npx cf d1 undelete <database id>` (the id is in Cloudflare's audit log). After that,
Time Travel cannot go to a minute before the undeletion.

## Locally

`npm run worker:dev` runs the Worker with a local database (apply the migrations first with
`npx wrangler d1 migrations apply DB --local --config worker/wrangler.jsonc`). The unit tests
run the Worker against Node's own SQLite with the real migrations (`worker/test/`).
