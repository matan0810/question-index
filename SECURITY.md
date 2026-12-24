# Security

What there is to protect, what the site stores and talks to, and how each threat is answered.
Update it whenever any of these change (CLAUDE.md, section 4).

## What the site stores on a device

Every key starts with `pastpaper:` (below without it; `src/utils/savedKeys.ts`). All the
owner's sites are served from `matan0810.github.io` and so share one storage: the prefix
keeps one site from reading or overwriting another's values by a shared name. Releases up to
1.9 saved under the bare names; the site moves them on start (`moveLegacyKeys`), a value
already under the new name winning. A course that renames an exam, a topic or a question type
has the old names rewritten in its saved values on start (`renameSaved`, DESIGN.md section 6):
a value that is not JSON is left alone, and one is written back only if something changed.
Being one origin, another of the owner's sites could
still read these values: nothing secret is stored here.

| Key                                    | What                                                                                                                                                                                                                                                                                                                                                                                                                       |
| -------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `progress_<course>`                    | Questions marked done (a list of question keys)                                                                                                                                                                                                                                                                                                                                                                            |
| `labels_<course>`                      | Questions marked hard or for later                                                                                                                                                                                                                                                                                                                                                                                         |
| `plan_<course>`                        | The study plan: the exam's day, the topics given and finished, review questions, the questions added to a topic, where today's walk stopped, the hard questions followed (the day last seen, the returns), the topics moved to a day or taken out, the settings (days off, the goal, the review days, the topics the exam covers, topics already known), the topics over several days                                      |
| `sim_<course>`                         | The simulation under way (its questions and their points, the time set or none, the start and end, how each question went) and the questions earlier simulations gave                                                                                                                                                                                                                                                      |
| `history_<course>`                     | The simulations finished (as `sim_<course>` keeps one) and past study plans (the exam's day, when it ran, its topics and those finished), until deleted                                                                                                                                                                                                                                                                    |
| `format_<course>`                      | Who sets the student's exam: a lecturer's format from the course's list, or their own exam: a name of at most 40 characters, 1–6 hours by halves, and 1–5 parts of 1–20 questions (40 in all), answered 1 to all, worth 1–200 points, each asking for chapters, types and topics from the course's own lists and a form from three, and the material allowed from three; with the latest exam's code it was chosen against |
| `reserved_<course>`                    | Simulation exams: how many, or which; covered, open or left out; set by a midterm plan                                                                                                                                                                                                                                                                                                                                     |
| `yearFrom:<course>`, `yearTo:<course>` | The header's year range                                                                                                                                                                                                                                                                                                                                                                                                    |
| `theme`                                | `dark` or `light`, once chosen                                                                                                                                                                                                                                                                                                                                                                                             |
| `wording`                              | `short`, once chosen; otherwise the default, the full wording                                                                                                                                                                                                                                                                                                                                                              |
| `lastCourse`                           | The course last opened, for the home page                                                                                                                                                                                                                                                                                                                                                                                  |
| `guideSeen`                            | `1` once the first-visit guide was closed                                                                                                                                                                                                                                                                                                                                                                                  |
| `account`                              | Signed in: the session token and the first name Google gave (at most 40 characters)                                                                                                                                                                                                                                                                                                                                        |
| `signIn`                               | A sign-in under way: a random secret, removed once signed in                                                                                                                                                                                                                                                                                                                                                               |
| `courses`                              | The course list as it last came (names and counts, no questions), so the site opens with it; asked for again on every visit, and read only by the same kind of visitor, guest or signed in                                                                                                                                                                                                                                 |
| `errorsSent`                           | The errors this device already told the server about, of one version, so each is sent once                                                                                                                                                                                                                                                                                                                                 |
| `counted`                              | What this device already counted today (DESIGN.md, "Counting use"), so each is counted once                                                                                                                                                                                                                                                                                                                                |
| `pending`                              | Signed in: the changes not yet taken by the server, under the synced names above                                                                                                                                                                                                                                                                                                                                           |

The service worker also keeps a copy of the site's own files, the course list and the public
courses in the browser's cache storage (`question-index-v2`) for offline use; nothing personal
is in it. Signed in, the site keeps the courses the student opened in a store of its own there
(`pastpaper-courses-` and a hash of the session), until they sign out.

"מחיקת ההתקדמות שלי" in the settings removes the synced names (DESIGN.md, "Erasing my progress"),
from the account too when signed in, after the visitor types a word; never the settings or another
project's names on the shared origin (`src/account/__tests__/sync.test.ts`, the browser test).

Every value read back is parsed and checked (`src/hooks/storage.ts`, `useProgress`,
`useLabels`, `useStudyPlan`: a day that exists, up to 300 entries in each list, each up to 100 characters, added questions counted 1 to 100, hard questions followed with a real day and 0 to 4 returns, topics moved only to a real day, days off as weekdays 0 to 6 and real days, the goal only `full` or `pass`,
`useSimulation`: up to 60 questions of up to 100 characters each worth 0 to 100 points, 0 (untimed) to 600 minutes, times that are numbers, results from a closed list, up to 300 questions used, `useReserved`: a count of 0 to 3 or up to 50 exam codes of the
course, and `hide` only when `true`, `useGlobalFilters`, `useLastCourse`: only a course that exists, `useGuide`: only `1`), never cast; a bad value means the default.
Storage is touched only through `readSaved` and `writeSaved` (`src/hooks/storage.ts`): a
browser that refuses it (cookies blocked, a full quota) gets the defaults and an unsaved visit,
never a broken page; the browser test checks both.

## What the server stores

The Worker (`SERVER.md`) keeps, in its D1 database:

- **The courses:** the exams and questions the site shows, without the answers and the notes
  kept with the data, and a copy with the summaries only (for who may not see the wording).
  Written only by the exam loader's workflow. Each has its `access` and `wording` settings,
  changed only by the admin (DESIGN.md, "Course access").
- **Course grants:** which account may open which invited course, and when it was granted.
  Deleted with the account, and with a course that is no longer published.
- **Reports of mistakes:** the course, the question, the kind (from a closed list) and up to
  500 characters of the student's words, cleaned of control and direction marks, with the
  time, and whether the owner marked it handled. No name, no account, no address. Read only in
  the admin screen; deleted after 90 days by the Worker's schedule, or earlier by the owner. A message from "כתבו לנו"
  (kind `message`) names the course and no question, and must have words.
- **Errors on devices:** the error's message, cleaned of quoted text, addresses, long numbers and
  Hebrew; the place in the site's file, the screen (never the rest of the address), the version, the
  browsers and systems it was met in, how many devices, whether the screen fell, and when it was
  first and last met. No account, no address, nothing that tells one device from another. Read only in
  the admin screen; deleted 90 days after it was first met, or earlier by the owner.
- **Use:** for each day, how many devices visited, visited signed in, and opened each course, tab,
  study plan or simulation. Sums only: the call carries no session and nothing that tells one device
  from another. Read only in the admin screen; deleted after 400 days.
- **Accounts:** for each, the HMAC-SHA256 of `google:` and the Google account id under the
  Worker's secret `ACCOUNT_PEPPER`, when it was made and when it was last used. No name,
  address, picture or email: Google is asked for `openid profile` only, the picture address it
  sends is ignored, and the name goes straight back to the device,
  sealed inside the one-time code and never stored. Deleted after 24 months
  without use.
- **Sessions:** the HMAC of each session token (never the token), its account, when it began
  and its end, a year after sign-in. Signing out deletes it; expired ones are deleted by the
  schedule.
- **A signed-in student's progress:** the synced names and their saved text, with when each
  was last changed, at most 400 names, 100,000 characters each and 2,000,000 in all.
  "מחיקת החשבון וההתקדמות שלי" deletes the account, its progress and all its sessions.
- **Sign-ins under way:** the HMAC of the OAuth state, the PKCE verifier, the hash of the
  browser's one-time secret and the page to return to, for at most 10 minutes. Once finished, the HMAC of the one-time code, its account
  and the page to return to, until it is used; an unused code stops working after 2 minutes
  and is deleted at the schedule's next run.
- **Rate-limit counters:** what was counted and the HMAC of the internet address (or of the
  account), never the address itself, deleted within ten minutes of the window's end (an
  hour).

## Hosts

The site talks to no host but its own, and the fonts are served from the site, with one
exception: the Worker (`api` in `package.json`), which it loads the courses from, sends
reports to and syncs a signed-in student's progress with, without cookies or a referrer; the Content Security Policy's `connect-src` names
that host and no other. The policy (`vite.config.ts`) enforces it, and the browser test,
which answers the Worker's calls itself, fails if any request goes to another host. Signing in
navigates the page to the Worker, which sends it to Google's sign-in page
(`accounts.google.com`) and back; the Worker alone calls Google's token endpoint
(`oauth2.googleapis.com`). A new host needs a reason, a change to the policy and a line here.

## Threats and what answers them

| Threat                             | Answer                                                                                                                                                                                                                                                                              | Checked by                                                                                                        |
| ---------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------- |
| Script injection (XSS)             | Text is rendered as React text; CSP allows only the site's own files; Trusted Types on, two policies (KaTeX, service worker)                                                                                                                                                        | e2e: CSP present, no violations                                                                                   |
| HTML from the data                 | Only KaTeX writes HTML, from the LaTeX in the repository's own data, through the `katex` policy                                                                                                                                                                                     | e2e: formulas render under CSP                                                                                    |
| Tampered saved choices             | Parsed and checked; a bad value means the default                                                                                                                                                                                                                                   | unit (`storage.test.ts`)                                                                                          |
| A compromised dependency           | Few runtime dependencies; `npm audit` blocks high advisories; no install scripts                                                                                                                                                                                                    | CI                                                                                                                |
| A compromised workflow step        | Read-only permissions by default; checkouts keep no token                                                                                                                                                                                                                           | review                                                                                                            |
| A planted service worker           | Only `<base>sw.js` passes the `sw` policy; `worker-src 'self'`                                                                                                                                                                                                                      | unit (`scriptUrl.test.ts`)                                                                                        |
| A stale or broken offline copy     | Only a real site page is saved; a release replaces it and drops old files                                                                                                                                                                                                           | unit (`tests/sw.test.ts`), e2e                                                                                    |
| A forged release                   | Releases only from the deploy workflow; version, commit and date checked                                                                                                                                                                                                            | unit (`changelog.test.ts`)                                                                                        |
| Junk or abuse through reports      | A report names a real question of a real course (a message: the course alone, with words), a kind from a closed list, at most 500 characters; unknown fields, bodies over 4 KB and anything else refused                                                                            | unit (`worker/test/reports.test.ts`)                                                                              |
| Flooding the server                | 10 reports an hour from one address, 500 a day from everyone, answered with 429 and `Retry-After`; the free plan has no bill to run up                                                                                                                                              | unit (`worker/test/reports.test.ts`)                                                                              |
| Personal details in an error       | Cleaned on the device and again on the server; the screen, file, version and browser each match a closed form, and unknown fields are refused; 20 an hour from one address, 500 a day from everyone                                                                                 | unit (`shared/errorReport.test.ts`, `src/utils/__tests__/errorReport.test.ts`, `worker/test/errors.test.ts`), e2e |
| Following a student by the counts  | A count is a name from a closed list, sent without the session, and only added to a day's sum; unknown fields refused; 300 calls an hour from one address, 10,000 a day from everyone                                                                                               | unit (`shared/usage.test.ts`, `worker/test/uses.test.ts`), e2e                                                    |
| Another site calling the API       | CORS answers the site's own origin only                                                                                                                                                                                                                                             | unit (`worker/test/reports.test.ts`)                                                                              |
| Tampered or broken course data     | Written only by a workflow with the Cloudflare token, never through the Worker; every course is read by the shared strict reader (`shared/courseDoc.ts`), on publishing and again in the site before it is used: unknown fields, wrong types, bad ids and broken references refused | unit (`courseDoc.test.ts`, `worker/test/courses.test.ts`, `src/api/__tests__/courses.test.ts`)                    |
| Answers leaking to students        | The published document leaves out `answer` and `check`                                                                                                                                                                                                                              | unit (`worker/test/courses.test.ts`)                                                                              |
| A stolen sign-in (CSRF, code)      | OAuth code flow with PKCE and a one-time state kept as its hash for 10 minutes; the code is exchanged by the Worker with the client secret; the ID token comes straight from Google over TLS and its issuer, audience, nonce and expiry are checked                                 | unit (`worker/test/accounts.test.ts`)                                                                             |
| A session read from an address     | The address carries only a one-time code, good for two minutes and one use; the session comes in the answer to a POST, so the history, a screenshot or a shared link holds nothing that signs in                                                                                    | unit (`worker/test/accounts.test.ts`)                                                                             |
| Signed in to another's account     | A sign-in is finished only by the browser that began it: it starts with the hash of a random secret kept there, and the code opens a session only with the secret, so a link holding someone else's code does nothing                                                               | unit (`worker/test/accounts.test.ts`, `src/account/__tests__/sync.test.ts`)                                       |
| Sent elsewhere after sign-in       | The page to return to is a path of the site's hash addresses only (`SIGN_IN_BACK`): no host, no `//`; the Worker redirects only to `SITE_URL`                                                                                                                                       | unit (`worker/test/accounts.test.ts`)                                                                             |
| Reading another's progress         | Every `/me` call needs a session token (Bearer, never a cookie, so no CSRF); the server keeps only its hash; the user is the session's, never a value from the client                                                                                                               | unit (`worker/test/accounts.test.ts`)                                                                             |
| Junk or floods in synced data      | Names from a closed list (`isDataName`), text only, capped per value, per account and per call; 1,000 writes an hour per account, 30 sign-ins an hour per address; read back on the device by the same checks as any saved value                                                    | unit (`worker/test/accounts.test.ts`, `src/account/__tests__/`)                                                   |
| A leak from the server             | Errors name nothing; logs hold method, path and status only                                                                                                                                                                                                                         | review, unit                                                                                                      |
| Opening a locked course            | The server decides from the session alone (an invalid token is a guest); a guest gets 401, a student without a grant 403, a closed course 404, with no content and before any 304; the list names a locked course without its numbers and leaves a closed one out                   | unit (`worker/test/access.test.ts`), e2e                                                                          |
| Wording to who may not see it      | A separate summary-only copy is published; one that is missing answers 503, never the full wording                                                                                                                                                                                  | unit (`worker/test/access.test.ts`)                                                                               |
| A shared cache keeping a course    | Every course answer and the list are `private, no-store` with `Vary: Authorization` unless the course is public; the service worker saves only public courses and deletes a copy the server refuses or the list locks                                                               | unit (`worker/test/access.test.ts`, `tests/sw.test.ts`)                                                           |
| A course's copy on a shared device | Kept for a signed-in student only, in a store named by the hash of the session, which the service worker never reads; deleted on signing out, on deleting the account, when the session or the course is refused, and when the list locks the course                                | unit (`src/api/__tests__/courseCopy.test.ts`, `tests/sw.test.ts`), e2e                                            |
| Someone else using the admin       | Every `/admin` route checks the session against `ADMIN_USERS` first (401, 403) and does nothing else; every value is checked against a closed list and capped                                                                                                                       | unit (`worker/test/access.test.ts`)                                                                               |
| Guessing an account code           | A code only names an account to the admin; it opens nothing by itself, and a grant needs the admin's session                                                                                                                                                                        | unit (`shared/access.test.ts`, `worker/test/access.test.ts`)                                                      |

## Known limits, accepted

- The session token is kept in `localStorage`, readable by a script on the shared origin
  (`matan0810.github.io`), such as another of the owner's sites. It reaches study progress only,
  and the CSP keeps outside scripts off this site. A custom domain would close it.
- Every hash about a person is keyed by `ACCOUNT_PEPPER`, which lives only in Cloudflare. If
  it were lost, every account would become unreachable (and be deleted after 24 months idle);
  if it leaked together with the database, the hashes would be no stronger than a bare SHA-256.
- What is deleted leaves the database at once, but Cloudflare's own history of it (Time Travel) can
  bring it back for 7 days on the free plan. After a restore, whoever had asked to be deleted is
  deleted again (SERVER.md, "Restoring the database").
- Reports are anonymous by design, signed in or not: someone could send many
  from many addresses. The daily cap bounds it, and each report is read by a person.
- An error's count is what devices say of themselves: someone could send made-up ones, within the
  limits. They are text on the admin screen and nothing acts on them.
- A saved course is shown until the server answers, so one that was made private or taken away
  may show for that moment; the answer takes it off the screen and deletes the copy.
- A device that stays offline keeps its copy of a course after access to it was taken away, until
  it is online again or the student signs out.
- A student who opened a course and copied it keeps the copy: access stops what the server
  sends next, not what a browser already has.
- KaTeX lays formulas out with inline style attributes, so the policy allows
  `style-src-attr 'unsafe-inline'`. Style attributes cannot run code; `<style>` elements and
  inline scripts stay forbidden.
- GitHub Pages sends no headers, so the policy is a `<meta>` tag and cannot forbid framing.
- Every Pages project of an account shares one origin (`<account>.github.io`), and with it
  `localStorage`. A custom domain gives the site an origin of its own.

## Repository settings

Set by the owner in the repository's settings on GitHub: Dependabot alerts and security
updates, secret scanning with push protection, CodeQL default setup, a ruleset blocking force
pushes and deletion on `master` and `dev`, and read-only workflow permissions.

## Reporting

Open an issue on the repository, or tell the owner directly.
