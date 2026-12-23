# Pastpaper

A study tool for university courses: every past exam question of a course, sorted by topic,
year and format, so a student sees what is asked, how often, and what is likely next. Three
courses of the Hebrew University so far: Infinitesimal Calculus 2 (80132), Linear Algebra 2
(80135) and Discrete Mathematics (80181). The interface is in Hebrew.

Live at https://matan0810.github.io/question-index/

## Features

- **Overview:** topics, chapters and question types by how often they are asked; a click opens
  the questions.
- **Practice:** the study plan up to the exam day, any topic as a short ladder of questions, the
  questions marked hard, and a simulation of the exam.
- **Exams:** every exam in full, by date or lecturer, with its parts and its questions.
- **Search:** every question, filtered by topic, chapter, type, year, session, semester,
  lecturer or free text; formulas rendered.
- **Insights:** the most frequent topics, topics overdue for a comeback, rare ones, trends since
  a set year, the course's recurring traps, and a heat map of topic × year whose chapters open
  to their topics.
- **Marks:** mark questions done, hard or for later from each question's ⋯ menu; saved on the device, per course.
- Filters live in the address, so a view can be shared as a link. Light and dark themes.
- Works offline once opened, and installs as an app from the browser.

## Commands

- `npm run dev`: the site with instant reload.
- `npm run check`: types, lint, format, unit tests (including the integrity of every course's
  data). Must pass before any push.
- `npm run build && npm run e2e`: the browser test.
- `npm run worker:build`: the server builds as a deploy would; nothing is published.
- `npm run size`: after a build, what a first visit downloads, against its budget.
- `npm run bump -- patch|minor|major`: prepare a release (`CLAUDE.md`, section 9).
- `npm run data:pull`: the courses the tests, the browser test and the brand files run on,
  into `.data/` (never committed): the dummy courses of `tests/fixtures/courses.json`, or,
  with `COURSES_FILE=<file>`, real ones (paperfetch's `out/courses.json`). `npm test` takes
  them when they are missing.
- `node scripts/make-fixture.ts <courses.json>`: the dummy courses again from real ones: their
  ids, years, codes, tags and structure, with every text replaced by filler. No course is open
  to a guest and CI holds no key, so CI runs on these; the real courses are checked by the same
  tests in paperfetch before they are published.
- `npm run data:report`: what each course's data still lacks (`DESIGN.md`, "Course data").
- `npm run backtest`: how much of each past exam the study plan's order would have covered
  (`DESIGN.md`, "Study plan").
- `npm run worker:dev`: the Cloudflare Worker locally (`SERVER.md`).

## Adding a course

The courses live in the private repository `matan0810/paperfetch`, in `courses/<id>/`, typed
by `shared/courseTypes.ts` here; its CLAUDE.md has the steps (a new course starts there with
`npm run scaffold:course`). A push there checks every course by this repository's rules and
tests and publishes it to the server's database, which the site reads: new exams and
corrections need no release of the site.

1. A course whose format depends on the lecturer lists one format for each in
   `EXAM_FORMATS`, with a part of the lecturer's name as the exams write it (`lecturerMatch`)
   and the year of their first exam in it (`fromYear`), its `lecturer` (the name students
   know) and `summary` (the exam in one line), which the lecturer choice shows. A student who
   writes from "כתבו לנו" in the settings (a lecturer missing, a format that changed) arrives
   as kind `message` in the admin screen (`#/admin`).
2. `npm run data:report` lists what a course's data still lacks. What is required and what is
   recommended: `DESIGN.md`, "Course data".
3. Once a new course is published: `COURSES_FILE=<paperfetch>/out/courses.json npm run
data:pull`, `node scripts/brand.ts` for its link card and `node scripts/make-fixture.ts`
   on the same file for the dummy courses, and commit both (a `minor` release). The numbers on a card are those of the
   day it was drawn; draw them again now and then.

## Layout

| Path                    | What                                                                                                              |
| ----------------------- | ----------------------------------------------------------------------------------------------------------------- |
| `src/courses/`          | A course as the site uses it, from the document the server sends; the data's checks                               |
| `src/api/`              | The server's calls: the courses and the reports                                                                   |
| `src/account/`          | Signing in and syncing a student's progress with the account                                                      |
| `src/utils/`            | Pure logic over exams and questions, with unit tests                                                              |
| `src/hooks/`            | State: the address, saved progress and labels, filters, statistics                                                |
| `src/math/`             | Rendering formulas with KaTeX                                                                                     |
| `src/pages/`            | The home page (`Home/`: course picker and progress) and the course page                                           |
| `src/tabs/`             | One folder per tab                                                                                                |
| `src/components/`       | Shared pieces: header, cards, chips, controls                                                                     |
| `src/styles/`           | Design tokens (`global.css`, light and dark), then one sheet per screen or part                                   |
| `brand.json`, `public/` | The name and tagline; the mark, icons, manifest and link card                                                     |
| `scripts/`              | Version bump, CHANGELOG helpers, release plan, brand files, the courses pulled and published                      |
| `shared/`               | What the site, the Worker and paperfetch share: the course document and its checks, reports                       |
| `worker/`               | The Cloudflare Worker and its database (`SERVER.md`)                                                              |
| `tests/e2e/`            | Browser test: `smoke.mjs` runs `steps/` in order (desktop, other contexts, phone, reports); `lib.mjs` the harness |
| `.github/`              | `checks.yml`, `ci.yml`, `deploy.yml`, `deploy-worker.yml`, Dependabot                                             |

How work is done is in `CLAUDE.md`; what the product does and why in `DESIGN.md`; what it
stores and how it is protected in `SECURITY.md`; every change in `CHANGELOG.md`. Planned work
and ideas are in the [issues](https://github.com/matan0810/question-index/issues).
