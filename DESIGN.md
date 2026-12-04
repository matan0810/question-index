# Question Index: design

What the product does and why: the rules, the numbers and the behaviour. A change to any of
them is made here first (CLAUDE.md, section 4).

## 1. Scope

| In                                                        | Out                                              |
| --------------------------------------------------------- | ------------------------------------------------ |
| Past exam questions of a course, summarised and tagged    | The full text of exams (copyright of the source) |
| Statistics over topics, chapters, types, years, lecturers | Solutions                                        |
| Personal study marks, saved on the device                 | Accounts, servers, syncing between devices       |
| Several courses, each in its own folder                   | Courses without verified source exams            |

The data is classified by hand from the exam PDFs ("סיווג ידני" in the footer): every question
has a primary topic, optional secondary topics, a chapter, a type and a one-line summary with
formulas in LaTeX.

## 2. Look

The design tokens are in `src/styles/global.css`, light (`:root`) and dark (`:root[data-dark]`).
The direction is editorial, like a printed study booklet: warm paper (`--bg`), black rules,
Frank Ruhl Libre for numbers and Heebo for text, square cards with a hard 2px offset shadow.
Each course has its own colour, the colour of its first chapter, carried by the title, the
course card, the active tab and the bars.

**The brand**: the name מדד שאלות and its tagline (`brand.json`), and the mark, three ascending
bars (`public/favicon.svg`), drawn into the icons and the link card by `scripts/brand.ts`.

**Colours that carry meaning** (the study labels, destructive actions, the question-type
chips) are tokens too (`--danger`, `--info`, `--chip-*`), so they follow the theme. Anything a
user can press is a real `<button>` or `<a>`: it is reached with the keyboard and announced by
screen readers.

**On a phone** the header is compact and the exam-format banner starts folded to one line
(open it with a tap), so the tabs are on the first screen, not below it. On a wide screen the
banner starts open.

## 3. Behaviour

### Course picker

All courses that are not `hidden`, in registry order, each with its number of exams,
questions and years; the totals above.

### Header (every tab)

The course, the format of its latest exam (chapters, points, rules), and two global filters
that narrow every tab at once: a year range and a lecturer. The year range is saved per course
on the device; on a first visit it starts 10 years back (`DEFAULT_LOOKBACK`), since older
exams follow older syllabi. The lecturer is in the address.

### Overview

Topics by number of questions, with the share of exams each appears in; 14 shown, 7 more per
step. Chapters and question types the same way. A click opens Search filtered by it. A
question is counted under every topic and type it touches, so the counts can add up to more
than the number of questions.

### Heatmap

Topic × exam: each cell is how many questions of that exam touch that topic. Exams from the
course's trend year (`TREND_FROM_YEAR`) are marked. Below it, a chart of questions per year
since that year, for the 5 most frequent topics at first; the student adds or removes topics.

### Exams

Every exam, newest first or by lecturer, filtered by year, session, semester, lecturer or text;
6 cards at a time. The latest exam is marked, and can be hidden to practise on it blind.

### Search

Every question, filtered by text, topic, chapter, type, year, session, semester, lecturer and
study mark; 50 at a time. Questions whose every topic left the syllabus ("לא בחומר") are hidden
unless asked for.

### Insights

One idea per card, all counted over the exams in view (the header's filters apply), and a
line on top that says so, with "שינוי" leading to the filters. The numbers come from
`src/utils/insights.ts`; topics that left the syllabus are skipped.

- **Recent and earlier.** Recent is the last 3 years in view, earlier the years before. With
  fewer than 4 exams on either side nothing is compared, and the cards that compare are
  hidden.
- **A topic's share** is the fraction of exams it appears in. It **rose** when its recent share
  is at least .25 above its earlier one, and **fell** when at least .3 below.
- **Points per topic.** A subpart with its own topic gives its points to that topic; the rest
  of the question's points go to the question's topic. Per exam: the total over the number of
  exams in view.
- **Study standing** (study mode only): how many of the 8 top topics have at least one question
  in view marked done; next up is the first top topic neither practised nor marked hard.
- **What matters most:** the 8 topics in the most exams (ties by points), each in its
  chapter's colour, with its points per exam and a bar of its share of exams.
- **Recurring questions:** the 5 most frequent families, the first open; see below.
- **How they ask:** the mix of the 5 main question types and "other", recent against earlier;
  the line under the title names the type whose share moved the most.
- **How much to learn:** the share of all points covered by the k most valuable topics,
  marked at 10 and 20. Hidden below 12 topics with points.
- **What changed:** up to 6 rising and 6 falling topics, each "N of recent against M of
  earlier", and up to 6 rare topics (in 1 or 2 exams).

### Questions that keep coming back

A family is the same question asked again in other words: the same method, other numbers.
Families are `TRAPS` in each course's `config.ts`, one list for the families and the pitfalls:
an entry with `questions` (keys `<exam code>__<question id>`) is a family, one without is a
pitfall. A family must reach at least 3 different exams; the data test enforces it, and that
every key is a real question, listed once.

- Families are chosen by hand. `node scripts/families.ts <course> [threshold]` only suggests
  candidates: questions whose summaries look alike (character trigrams) within a shared topic.
- Insights lists the families by the number of exams in view (the header's filters apply),
  then the pitfalls; 5 at first, all on request. A row shows the count of exams and a strip
  with a mark for each year of the exams in view, the first on the start side, filled in the
  years the family appeared. It opens to the method and a button to all the family's
  questions; the first row stands open until the student opens or folds one.
- Every question of a family carries "חוזרת ב-N מבחנים"; a question in two families shows the
  one that reached more exams.
- `?family=<id>` filters Search to the family, with its method above the results. An unknown id
  is ignored.

### Study mode

Off by default, per course. Each question cycles none → done → hard → later; the header counts
them, and Search filters by them. Everything stays on the device.

## 4. Offline copy and installing

`public/sw.js` saves the page, its scripts, its stylesheets, the icons and the woff2 fonts the
stylesheets use (every browser with a service worker reads woff2; the older formats would add
1.4 MB). Every course's data is inside the script, so the whole site works with no connection:
about 1.5 MB on the device. The page comes from the network when it answers within 2.5
seconds, so a release shows on the next visit, and from the saved copy otherwise. A page is
saved only if it really is the site, so a host error page never replaces it. With the web
manifest, this lets the browser offer to install the site as an app; there is no button of
ours. The approach is the Pantheon's, shared across projects.

## 5. Addresses

Hash addresses, so GitHub Pages serves every one of them.

| Address                       | Screen                                     |
| ----------------------------- | ------------------------------------------ |
| `#/`                          | Course picker                              |
| `#/course/<id>`               | A course, Overview                         |
| `#/course/<id>?tab=<tab>`     | `heatmap`, `exams`, `search` or `insights` |
| `…&topic=&chapter=&type=&q=…` | Search filters                             |
| `…&family=<id>`               | Search, one family of recurring questions  |
| `…&examYear=&examMoed=…`      | Exams filters                              |
| `…&activeLecturer=`           | The header's lecturer filter               |
