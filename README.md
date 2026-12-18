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
- `npm run bump -- patch|minor|major`: prepare a release (`CLAUDE.md`, section 9).
- `npm run scaffold:course -- scripts/course-specs/<id>.json`: start a new course.
- `npm run data:report`: what each course's data still lacks (`DESIGN.md`, "Course data").
- `npm run backtest`: how much of each past exam the study plan's order would have covered
  (`DESIGN.md`, "Study plan").
- `npm run worker:dev`: the Cloudflare Worker locally (`SERVER.md`).
- `node scripts/families.ts <course> [threshold]`: suggest families of recurring questions
  (`DESIGN.md`).

## Adding a course

1. Write a spec like `scripts/course-specs/discrete.json` (the course, its chapters, topics in
   syllabus order, question types, exam format) and run `npm run scaffold:course` with it. It
   writes `src/courses/<id>/config.ts`, `topics.ts` and an empty `exams.ts`, and adds the
   course to `src/courses/index.ts`. With `"hidden": true` in the spec's `course`, the course
   stays off the home page (its address still opens it) until it is removed from `config.ts`.
2. Fill `exams.ts` from the source PDFs. Exams from the HUJI exam library are fetched and
   drafted by `matan0810/paperfetch` (its CLAUDE.md has the steps); each keeps its
   library file name as `source`. The shape of an exam, a question and a part is
   `Exam` in `src/courses/types.ts`.
3. Set the exam's shape for a simulation in `EXAM_FORMAT.shape` of `config.ts` (the spec's
   `examFormat.shape`): its hours and its parts, each with its questions by chapter, how many
   are answered and what the part is worth. When the exam's format changes, change only that.
   A course whose format depends on the lecturer lists one format for each in `EXAM_FORMATS`,
   with a part of the lecturer's name as the exams write it (`lecturerMatch`) and the year of
   their first exam in it (`fromYear`); a new lecturer or a new format is one more entry, with
   its `lecturer` (the name students know) and `summary` (the exam in one line), which the
   lecturer choice shows. A student who writes from "כתבו לנו" in the settings (a lecturer
   missing, a format that changed) arrives as kind `message` in the daily reports issue.
4. `npm run check` validates the new data, and `npm run data:report` lists what it still
   lacks. What is required and what is recommended: `DESIGN.md`, "Course data".
5. Run `node scripts/brand.ts` once the course is on the home page, and again after new
   exams: each course's link card shows its numbers, and `npm run check` fails while a card
   is missing or out of date.

## Layout

| Path                    | What                                                                                                              |
| ----------------------- | ----------------------------------------------------------------------------------------------------------------- |
| `src/courses/`          | One folder per course, the registry and the data's types                                                          |
| `src/utils/`            | Pure logic over exams and questions, with unit tests                                                              |
| `src/hooks/`            | State: the address, saved progress and labels, filters, statistics                                                |
| `src/math/`             | Rendering formulas with KaTeX                                                                                     |
| `src/pages/`            | The course picker and the course page                                                                             |
| `src/tabs/`             | One folder per tab                                                                                                |
| `src/components/`       | Shared pieces: header, cards, chips, controls                                                                     |
| `src/styles/`           | Design tokens (`global.css`, light and dark), then one sheet per screen or part                                   |
| `brand.json`, `public/` | The name and tagline; the mark, icons, manifest and link card                                                     |
| `scripts/`              | Version bump, CHANGELOG helpers, release plan, brand files, scaffold                                              |
| `shared/`               | What the site and the Worker both check: reports and their digest                                                 |
| `worker/`               | The Cloudflare Worker and its database (`SERVER.md`)                                                              |
| `tests/e2e/`            | Browser test: `smoke.mjs` runs `steps/` in order (desktop, other contexts, phone, reports); `lib.mjs` the harness |
| `.github/`              | `checks.yml`, `ci.yml`, `deploy.yml`, `deploy-worker.yml`, `reports.yml`, Dependabot                              |

How work is done is in `CLAUDE.md`; what the product does and why in `DESIGN.md`; what it
stores and how it is protected in `SECURITY.md`; every change in `CHANGELOG.md`. Planned work
and ideas are in the [issues](https://github.com/matan0810/question-index/issues).
