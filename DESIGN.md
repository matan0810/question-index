# Question Index: design

What the product does and why: the rules, the numbers and the behaviour. A change to any of
them is made here first (CLAUDE.md, section 4).

## 1. Scope

| In                                                        | Out                                                      |
| --------------------------------------------------------- | -------------------------------------------------------- |
| Past exam questions of a course, summarised and tagged    | The full text of exams (copyright of the source)         |
| Statistics over topics, chapters, types, years, lecturers | Solutions                                                |
| Personal study marks, saved on the device                 | Accounts and syncing between devices, for now (issue #9) |
| Several courses, each in its own folder                   | Courses without verified source exams                    |

The data is classified by hand from the exam PDFs ("סיווג ידני" in the footer): every question
has a primary topic, optional secondary topics, a chapter (given, or from its topics: section 6),
a type and a one-line summary with formulas in LaTeX. A formula is a left-to-right island in the
right-to-left line, and the bidi algorithm does not mirror arrows: an implication between
words and a formula is written ⟹ in the words, which the page shows as ⟸ so that it points the
way the line reads.

## 2. Look

The design tokens are in `src/styles/global.css`, light (`:root`) and dark (`:root[data-dark]`).
The direction is editorial, like a printed study booklet: warm paper (`--bg`), black rules,
Heebo for text and numbers, Frank Ruhl Libre for the line a screen with nothing to show says,
square cards with a hard 2px offset shadow.
Each course has its own colour, the colour of its first chapter, carried by the title, the
course card, the active tab, the bars and the main buttons (`--action`; green outside a course).
Secondary text (`--muted`, `--subdued`) and the reserved tag meet 4.5:1 on the page, the cards
and the wells, in both themes (WCAG AA for small text; the owner, 2026-12-12, option ב).
Left fainter on purpose: topics out of the syllabus, and numbers inside the chart colours.
Text in the course's colour (links, small actions) uses `--course-ink`: the colour itself, and
on the dark theme the colour mixed 55% with white, so even a navy course reads on a dark card.
The theme follows the device's own light or dark setting until the visitor chooses one in the
settings; the choice is kept and then wins, and a device that changes its setting is followed
only while there is no choice.
Switching between light and dark cross-fades the whole page in about a quarter of a second
(a view transition), and every colour changes in the same frame, so no control lags behind;
with reduced motion, or in a browser without view transitions, it changes at once.

**The brand**: the name Pastpaper and its tagline (`brand.json`), and the mark, three past
papers fanned out in the three chapter colours, the top one checked (`public/favicon.svg`). The
mark is transparent, for the browser's tab and the top bar; `scripts/brand.ts` puts it on a
paper tile for the home-screen icons and the link card, which must be full squares.

**A card for each course.** A chat reads no address after "#", so each course on the home page
has a small page of its own, `c/<id>/`, written by the build: it carries the course's own link
card (its name, number and how many questions from how many exams, in the course's colour and
the site's typeface) and opens the course, with no script. The card's facts are drawn from the
registry by `scripts/brand.ts` into `public/brand/courses.json`; a test fails while they are
out of date. The share button in the course's top bar hands out that address: the phone's
share sheet where there is one, a copied link otherwise. When the service worker answers that
address with the site, the site opens the course itself.

**Colours that carry meaning** (the study labels, destructive actions, the question-type
chips) are tokens too (`--danger`, `--info`, `--chip-*`), so they follow the theme. A choice
from a list is the site's own menu (`SelectMenu`), never the browser's: it opens on the value
held, arrows move along it, Enter or a tap chooses, Escape or a tap elsewhere closes. A
menu that would run off the screen (its button wrapped to the start of a phone's row) opens
from the button's other side. A list's
order is a button that says what it is and what is in force ("מיון: מהחדש לישן"), opening
the same menu. Anything a
user can press is a real `<button>` or `<a>`: it is reached with the keyboard and announced by
screen readers.

**The course's card** (its name, its numbers, the filters, and where the student stands) tops every
tab on a wide screen: it gives the course its face, and there is room for it (the owner,
2026-12-23). Practice draws on every exam, so its card has no filters, and leaves the plan's days
and where to start to its own cards below. **On a phone it is Overview's alone** (the owner,
2026-12-22): every other tab starts with the tabs, right under the top bar, which names the course
already, then a quiet row with the years and the lecturer (none in Practice), then the content.
There the card's numbers are one quiet line under the course's name, and the year range drops its
word so both filters share a line.

**The tabs stay when scrolled past:** a thin strip along the top of the window, words alone
(`TabBar`, `useScrolledPast`). At the top of the page nothing changes. A tab opened from the
strip opens at its start. Whatever sticks to the top sits under it (`--strip`).

**A change of tab is soft** (the owner, 2026-12-24): one mark slides to the tab chosen; where the
card above the tabs is not the same height (a phone shows it on Overview alone) the tabs glide from
where they were tapped instead of jumping; what is under them fades in. About a quarter of a second,
and none of it for a visitor who asked for less motion (`useTabMotion`).

**A button that cannot be pressed yet** is grey, and says what is missing ("קודם בוחרים תאריך",
"בחרו נושא") rather than fade.

## 3. Behaviour

### Course picker

The course last opened, with a button back to it (`lastCourse` on the device), and, when the
student has started it, how far they are: a bar of the questions marked done out of the
course's, and the days to the exam of its study plan (the owner, 2026-12-20, "a personal hub"
on the look the page had). Signed in, it greets the student by first name. On a first visit,
the site's name and what it does in three lines: every question by topic, year and kind; a
study plan to the exam's day; a simulation like the real exam.

A guest sees a card beside the top: what signing in gives (progress on every device, the
courses open to the signed-in), "התחברות עם Google", and that it is optional, as everything
is kept on the device.

Below, "הקורסים שלי": every open course the student has started (a question done or a plan
running), each with its bar; then every other course, as "עוד קורסים" (or "בחרו קורס" when
none is started), in registry order and under a quiet line naming its university (the
course's own header names only its number). What is read for this is parsed and checked
(`src/utils/courseStanding.ts`); questions done never count past the course's own. Each course
is a card in its colour with its number of exams, questions and years. In the dark theme a
tint of the colour turns muddy, so the cards stay plain, with a stripe of the colour on top.
A course the visitor may not open yet is listed with a bare lock beside its arrow (no word, the
owner 2026-12-19; read aloud and on hover as "פתוח למחוברים" or "פתוח בהרשאה") instead of its
numbers, which the server does not send ("Course access" below).

### Header (every tab)

The course and two global filters that narrow every tab at once: a year range and a lecturer.
The year range is saved per course on the device; on a first visit it starts 10 years back
(`DEFAULT_LOOKBACK`), since older exams follow older syllabi. The lecturer is in the address;
its list holds only lecturers with an exam in the chosen years, and the one chosen.

- **The year range** is one chip that reads as the range and opens its two ends, "משנת" and
  "עד שנת", each a menu of the course's years with exams, newest first, never past the other
  end. The course's first and latest years are open ends, so next year's exams join a range
  that ends now; "5 / 10 latest" (offered when the course has more years) and "all" are one
  tap and close it (`src/utils/yearRange.ts`). Escape closes the menu open inside it first.
- **The course switcher** lists every course, the open one checked, and the home page as a
  quieter link under them. Another course opens on the tab open now; filters and the open exam
  stay behind, since they belong to the course they were chosen in (`courseAddress`).
- Menus and pickers that open from a button close on a tap outside them and on Escape
  (`usePopover`).
- The tab's title is the course's short name, then the site's ("אינפי 2 · Pastpaper", the
  owner, 2026-12-12): a tab shows only its start.

Under the filters, the student's way in (`src/utils/studyGuide.ts`). Before any mark: "where to
start", the first 3 topics in the study plan's order (see Study plan), over the exams in view;
a topic, not an exam, since practising by topic is what the site is for, and a click opens its
ladder in Practice. Over the header's
default years it starts on the plan's first topic, so the two point the same way. Once something is marked: how many
of the questions in view are solved (of the whole course in Practice), a link to the questions marked hard and one to those for later (each
only when there are any), and the next topic: the first of the top 8 in that order neither solved nor marked hard,
opening its ladder in Practice.
On a phone the bar goes, so the tabs stay on the first screen.

The settings are a window of parts (the owner, 2026-12-19: option B): a list at the start,
"החשבון" (signed in: the name and the account code with a copy button; the owner, 2026-12-19: the code is not in the menu), "מראה", "מבחנים לסימולציה" and "ההתקדמות בקורס" (in a course), "הנתונים שלי" and "אודות", and
the part chosen beside it, the first unless one is named; the window keeps its height as the
parts change. On a phone it rises from the bottom (at once, when the device asks for less
motion) with the list alone, and a part takes the list's place with a way back to it. Its
address names the part (`?settings=1` for the window, `?settings=data` for a part); moving
between parts stays in the one history entry, so Back closes the window. The plan's "שינוי"
opens it at the reserved exams. A guest opens it from the gear; signed in, from the account
menu. The parts hold the theme
(light and dark side by side, the one on plain to see), the student's progress in the course
with two separate erases, "solved" (`איפוס ההתקדמות`) and the hard and later marks
(`ניקוי הסימונים`), each asking first, and what the site is and its version. In a course,
"כתבו לנו" opens a box at its own address (`?write=1`) for words
about the course: a lecturer missing, a format that changed, an idea. It goes as a report of
kind `message` with no question. It lives here, where a student looks for it, and nowhere in
the way of studying (the owner, 2026-12-17).
Erasing lives there, away from the progress the student looks at every day.

Cards whose reading is not obvious (topic ranking, heat map, and the Insights cards) carry a
small "i" that opens one line on how to read them, in the card, and folds it away again.

### Overview

What the course is, read before studying; nothing to practise (that is Practice). On top, "what the exam looks like", from the course's latest exam: each chapter as a row in its
colour with its points, what it asks and its warning, then the rules (time, material, points).
It is read once before studying, so it sits here rather than on every tab. Where the format
depends on who sets the exam (`EXAM_FORMATS`: Calculus 2, Linear Algebra 2 and Discrete
Mathematics), the card shows the format of the latest exam's lecturer, from the latest year it
fits (`fromYear`), its rows the parts of that lecturer's paper when the paper has parts
(`src/utils/examFormat.ts`). A lecturer's format is listed only where at least two of their
papers keep it (the owner, 2026-12-17; `formatChoice.test.ts` checks every course): a one-off
paper, or a lecturer whose papers differ (Gurevich's winters of 2026), gets the course's own
default (`EXAM_FORMAT`), "המבנה הרגיל", which then heads the list tagged "ברירת מחדל". A format
may keep to one semester (`semester`: Gurevich's spring papers); an option is a lecturer from a
year (`lecturerMatch@fromYear`). The next exam may be
set by another, so the lecturer's name sits at the end of the card's head, in every course, and
opens "מי מלמד אתכם?" (`?format=1`): each format with its exam in one line (`summary`), the
latest exam's first, tagged and marked, a tap chooses. A course with one format lists it alone,
named by its latest exam's lecturers.

Below, "המרצה שלי לא ברשימה" describes an exam the site does not know, simply by default and
exactly if the student wants (the owner, 2026-12-17). It opens as one part: questions, how many
to answer and the points, with the hours and an optional name; what material is allowed is
one row folded under the hours (not said, allowed, none), shown on the card once said. "+ הוספת חלק" adds parts (up to
5, 40 questions in all), each with its own numbers; the points are typed (1–200 a
part) and need not add up to 100 (Last's paper is 102). Each part reads "שאלות מכל החומר"
until "שינוי" opens what it asks: chapters, question types, the answer format (where the
course has more than one) and, behind one more tap, topics of the chosen chapters. The card shows a row
per part with what it asks, and the total when it is not 100; the simulation spreads each
part's questions over its chapters by how many questions fit, evenly when none do. Nothing is
sent: a student studying is not asked to write to us (the settings have "כתבו לנו"). The choice
is saved per course (`format_<course>`) with the latest exam's code, and forgotten once a newer
exam is on the site: a new exam is news that may change the answer
(`src/utils/formatChoice.ts`).

Topics ranked by questions (ties by exams), each with its place, the chapter's colour, in how
many of the exams in view it appears and a bar; 14 shown, the rest behind "more", and those out
of the syllabus folded away below. Beside them, the chapters as one bar of shares and a row
each (a piece of the bar opens its chapter like its row, and pointing at one lights the other;
the bar is for the eye and the pointer, the rows for the keyboard and screen readers), and the question types as rows filled in proportion. A click opens Questions on it, with
the same count (`src/utils/overview.ts`). A question counts under every topic and type it
touches, so those can add up to more than the questions; under its own chapter only, so the
chapters add up to the whole.

### Practice

Where the student practises, apart from the tabs that browse (the owner's choice: the plan's
ladders and the simulation do not belong in Questions or Exams). Its tab sits after Overview,
and whatever it has open is in the address, so the back button leaves it and a reload keeps
it: a topic's ladder, the day's review question, today's walk or the simulation (see Study
plan, Topic ladder and Simulation). Anything of Practice in an address opens Practice, so the
old addresses on Questions (`tab=search&ladder=…`, `walk=…`) and Exams (`tab=exams&sim=1`)
still work. Another tab leaves what Practice had open behind.

Every way to practise leads here: the plan, where to start and the header's next topic (a
topic's ladder), the questions marked hard, and the simulation. Browsing a topic's questions
in full stays in Questions.

**Practice by choice** (the owner, 2026-12-18: more freedom than one topic): topics as chips,
several at once, none chosen at first; then the marks to include (לא נפתרו by default, also
נפתרו, קשות, להמשך; a question matching any chosen mark counts, none chosen means all). Counts
show beside each chip and on the button, which stays disabled until there is a question. The
session lists each question once, in the order of the chosen topics' ladders (own topic first,
then newest), which is not a difficulty order. Marking solved is the question's ⋯ menu. The
choice is in the address (`mix`, `mixOn`) (`src/utils/mix.ts`).

**Its home: choose first, details later** (the owner, 2026-12-22; it costs one more tap): the
plan's card, which before there is a plan only offers one ("מתי המבחן?" opens the form with its
month showing), then "או תרגול עכשיו" ("עוד דרכים לתרגל" beside a running plan): a row for each
way, all of it one button to that way's own screen. "שאלות לפי נושא" (`pick=1`) has where to start,
until something is marked, over the choice of topics; "בוחן קצר" opens the quiz with a topic
chosen already; "סימולציה" its start. While questions are marked hard, a last row opens them or a
quiz of them. The plan and the rows are two columns on a wide screen, one under the other on a
phone. On a wide screen with no plan, half of it would stand empty, so the choice of topics is
open there in place of its row, with the plan and the other ways beside it (the owner,
2026-12-23).

**One session for every source** (`src/tabs/Practice/Session`, `src/utils/session.ts`; the
owner chose one way over a list or a switch): a topic's ladder, the day's review question,
today's questions and the questions marked hard are all walked one question at a time, under
the same head: "לתרגול" back home, "שאלה N מתוך M", what the session is ("נושא", "שאלת חזרה",
"שאלות היום", "שאלות קשות"), its name or the question's topic, and a bar of how far along. Back
and next move between the questions; the question shown is in the address (`at=<key>`, or
`walk=<key>` for today's), so a reload keeps it. Moving between questions replaces the
address rather than adding to the history, so Back leaves the session; a session left that way
or by another tab opens again on the question it showed last, while the course stays open (in
memory, not saved). The header's years and lecturer are left out of Practice, which draws on
every exam, and its numbers count every exam: a filter tapped there by mistake did nothing but
cost the student their place. Under the head, a step for each question shows where the
student is and goes straight to any of them, marked once solved. After the last one the same
end for all, with "הקודמת" back to the last question:
"סיימתם N שאלות", the session's questions by the student's marks ("נפתרו", "קשה", "להמשך", those
there are), and what its source offers next: for a topic, "סיימתי את הנושא" (with a plan), "לנושא
הבא" (the next in syllabus order that has questions), "עוד שאלה בנושא" (with a plan) and all its
questions; for today, its topics to mark finished and more topics. The questions marked hard
are taken as the session opens, so one taken off "hard" on the way stays in place. The
simulation is timed and stays apart (see Simulation).

With nothing open, Practice shows its home (above).

### Heat map

The last card of Insights, no longer a tab of its own (the owner's choice: what was asked when
is one more reading of the exams, beside the trends); its old address, `tab=heatmap`, opens
Insights. Topics down, years across: each cell is how many questions of that year touch the topic, the
same count the Questions tab shows for that topic and year (`src/utils/heatmap.ts`).

- **Rows.** Each chapter is a row of its own, which opens to its topics; the first chapter
  starts open. A topic sits under the chapter most of its questions belong to (or, if it is
  never a question's main topic, of the questions it appears in), in syllabus order, those out
  of the syllabus last and dimmed. A chapter's row counts each question once.
- **Columns.** One per year, newest next to the names (older years scroll away from them),
  with how many exams it had, the latest year marked. A year's head
  opens it into one column per exam and closes it again.
- **Shades.** Four steps of the course colour up to the largest cell, counted separately for
  chapters' rows and topics' rows; the numbers are in the cells, so the legend is "less → more".
- **A cell** with questions opens them in the Questions tab; under the pointer it lifts with a
  ring of the text colour around a gap of the page colour, which shows on the darkest cell: the topic (or chapter) and the
  year, or the exam's year, session and semester.
- **Trends.** A small "עולה" or "יורד" by a topic that rose or fell, by the Insights rule
  below; hovering it gives the numbers. No chart: the trends belong to Insights.
- **Chapter names** are short: without the syllabus reference in brackets, at most two lines;
  the full name is the row's tooltip.
- **On a phone** the topic names stay put and the years scroll sideways; a chapter's name takes a line of its own above its row, and a topic's trend goes under
  its name. The page itself never scrolls sideways.

### Exams

A list of the exams in view beside the open exam, shown as the paper it was. The list is
grouped by year (by lecturer when sorted by lecturer), newest first, and searched by text (its
code, year, moed and lecturers, and its questions' text, subparts and topics' names; every word
of the query, in any order); the other filters fold under "סינון", and the order is one control of its own above the list, with
how many exams it holds (the same control as the Questions tab's). On a wide screen an exam is always open:
the one in the address (`exam=<code>`), else the first listed. On a phone the list is a page of
its own, an exam opens over it, and the back button returns to the list.

The phone's list (the owner, 2026-12-22) is a line for each year with a cell for each exam, first
held first: its session and semester, a bar along the foot for how much of it is solved, green
once all is, a lock when it is kept for a simulation. The date is on the paper. The search and
"סינון" share a line, and the order is inside the filters. Sorted by lecturer it is a plain list.

- The paper: the title (year, session, semester) with a tick when it was checked against the
  source, then the date, lecturers and duration (no lecturer when the source names none); a chip per
  chapter with what it was worth (points, or the count of questions in an exam without points);
  once a question is marked, a dot per question (solved, hard, later) and the counts; then its parts in order, each with "answer N
  of M" and its points, and the questions that belong to no part last.
- Printing (the owner, 2026-12-11, option א: no room to write): a round printer button
  ("להדפסה" to a screen reader) beside the title
  prints the paper alone, as a clean exam: the course's name, the title, date, lecturers and
  duration, the parts and every question with its points and formulas; no tags, marks,
  chapters, progress or controls, and a solved question keeps its number. On a covered reserved
  exam the button stays in its place, faded, and says "כדי להדפיס, קודם מציגים את השאלות" (the owner,
  2026-12-12: a button that does not apply looks it, rather than leaving a gap). A running simulation prints the same way from its own
  printer button, without its clock (`src/styles/print.css`: whatever page holds a `.print-sheet`
  prints it alone; without one, the page prints as the browser would). Always in the light
  theme: the dark one is set aside while printing and comes back after.
- Previous and next: a row above the title with two labelled pills, "מבחן קודם" and "מבחן הבא"
  (on a phone after "כל המבחנים", in the same row), and two cards at the paper's end that
  name their exams. When the list runs by date they go through time, whichever way the list is
  sorted: previous is the older exam, next the newer. Sorted by lecturer, they follow the list.
  A missing side keeps its place, so the other never moves under the finger.
- A question: its number in its chapter's colour, its topics and type (each opens the
  questions of that topic or type), its family of recurring questions, its text and its
  subparts. Most questions with parts are about more than one topic (136 of Linear Algebra
  2's 147), so the head names every topic the parts name, the question's own first, and when
  the parts differ each topic names its parts beside it in a small chip ("א, ב"; a subpart
  about another topic than its part's as "א.i"), so nothing comes between the parts (the
  owner, 2026-12-17). The head names every type its parts ask, too, without parts. When the
  list is filtered by topic or type and only some parts are of it, the others are dimmed
  (`focusedParts`); when all or none are, nothing is (`questionTopics`). Topics the
  question touches besides (its `topics`) come last, quieter: grey, not in the chapter's
  colour. The head so names every topic the question is counted under. A topic that left the syllabus is
  dimmed and marked.
- Marks: three on each question, each on or off by itself (done, hard, later), behind one
  small ⋯ button that opens a menu, so they take no room and are never set by a stray tap. Once
  the student has marked anything, the paper shows how many are done, hard and for later.
- Exams kept for a simulation carry a "לסימולציה" tag here and on their paper, where their
  questions are covered (see Reserved exams).

### Questions

Every question in view (the tab's address keeps its old name, `tab=search`), searched by text
(its summary and its subparts, its topics' names, its exam; every word of the query, in any
order) and narrowed by facets: topic (grouped under the
chapter most of its questions belong to; the chapter's first box, "כל הפרק", picks all of it), question
type, answer format (only where a course has both), year, session, semester, lecturer, and, once anything is marked, the student's marks. Within a facet
the values are alternatives; across facets all must hold. Each value shows how many questions
choosing it would show, given every other filter. Values keep their place and their order (the
course's, most asked first) whatever is chosen, so a click never moves what is under the
pointer, and nothing appears above them when something is chosen (the chosen values show as
removable chips only on the phone, where the facets are in a sheet); one that would show none is dimmed and cannot be picked, unless it is chosen. Long
lists start short (5 topics a chapter, 9 years, 6 lecturers; a chosen one further down shows
too) and open with "עוד N", which then reads "הצגת פחות" and folds them back. A facet's values sit in the address comma-separated (`topic=trees,graphs`);
unknown values are ignored.

- Years and lecturer appear twice, on purpose. The header's range is the standing choice,
  saved on the device and applied to every tab ("I study from 2016 on"); a change reaches the
  site's other open browser tabs, as the theme and every saved mark do. The facets are a quick
  look inside it ("only 2023", "only this lecturer"), held in the address and gone when cleared.
- Questions whose every topic left the syllabus are hidden unless asked for. A question from a
  reserved exam carries the tag by its source, its text covered (see Reserved exams).
- The answer format is a fact about the paper, apart from the type (`closed` on the question,
  the owner, 2026-12-17): "אמריקאית" when the student picks the one right answer of a few,
  "רב-ברירה" when the student judges each statement of a list, any number of them true (true
  or false to circle, always/never/sometimes), both without a justification; "פתוחה"
  otherwise. The type still says what is asked, so a closed count is a "חישוב". A closed
  question carries its format's tag, and the facet "צורת שאלה" has a small ⓘ that tells the
  two apart. An address of an old release that filtered by the type "multiple_choice", or by
  the one closed format "choice" of 1.13, opens filtered by both closed formats
  (`typeFormats` in `RENAMED`, `OLD_CLOSED_FORMAT`).
- A question is a card of its own, its chapter's colour along its start edge, so questions
  read apart. A card: where it comes from (year, session, semester, question number, which opens the exam's
  paper), its tags, its text, its points, and the ⋯ menu of marks. The text lists each part
  once: a text written "א) … ב) …" takes its subparts under the parts they name (`א.i` under
  `א`), items a part's text spells out ("(i) … (ii) …") stand for its subparts in the text's
  wording, so nothing reads twice, and a part of another topic names it, with "לא בחומר" when it left the syllabus
  (`questionLayout`, `src/utils/parts.ts`). A solved
  question has a check before its source. On a phone the points join the source line.
- 50 rows at a time. On a wide screen the facets stand beside the results; on a phone they
  open in a sheet from the bottom whose button shows how many questions it will show.

### Insights

One idea per card, all counted over the exams in view (the header's filters apply), and a
line on top that says so, with "שינוי" leading to the filters. The numbers come from
`src/utils/insights.ts`; topics that left the syllabus are skipped.

- **Recent and earlier.** Recent is from the year the course took its present form, a new
  syllabus or lecturer (`RECENT_FROM_YEAR` in its `config.ts`); a course without one takes
  the last 3 years in view. Earlier is the years before. With fewer than 4 exams on either
  side nothing is compared: in place of what changed, a line says why, and, when the header's
  years are the reason and every year would do, a button shows every year.
- **A topic's share** is the fraction of exams it appears in. It **rose** when its recent share
  is at least .25 above its earlier one, and **fell** when at least .3 below.
- **Points per topic.** A part with points gives them to its topic; the points no part names
  go to the question's topic (its first part's). Per exam: the total over the number of
  exams in view.
- **Study standing** (once anything is marked): how many of the 8 top topics have at least one question
  in view marked done; next up is the first top topic neither practised nor marked hard.
- **What matters most:** the 8 topics in the most exams (ties by points), each in its
  chapter's colour, with its points per exam and a bar of its share of exams.
- **Recurring questions:** the 5 most frequent families, the first open; see below.
- **How they ask:** the mix of the 5 main question types and "other", recent against earlier;
  the line under the title names the type whose share moved the most. A type under the pointer
  (a segment or its name) lights up in both rows and the others dim; a segment opens that type's
  questions in its period's years, a name opens them in every year. A segment of 8% or more
  shows its number when the number fits whole; a cut number would read as another.
- **How much to learn:** the share of all points covered by the k most valuable topics, marked
  at 10 and 20. The pointer on the curve adds a point of its own, "k topics · N%"; a marked
  point (a real button, for the keyboard) or a click on the curve opens exactly those topics'
  questions. No slider: the drawing is the control. Hidden below 12 topics with points.
- **What changed:** up to 6 rising and 6 falling topics, each "N of recent against M of
  earlier", and up to 6 rare topics (in 1 or 2 exams), none of them already rising or falling; on a phone
  the rare ones come last.

### Questions that keep coming back

A family is the same question asked again in other words: the same method, other numbers.
Families are `TRAPS` in each course's `config.ts` (paperfetch), one list for the families and the pitfalls:
an entry with `questions` (keys `<exam code>__<question id>`) is a family, one without is a
pitfall. A family must reach at least 3 different exams; the data test enforces it, and that
every key is a real question, listed once.

- Families are chosen by hand. paperfetch's `npm run families -- <course>` only suggests
  candidates: questions whose summaries look alike (character trigrams) within a shared topic.
- Insights lists the families by the number of exams in view (the header's filters apply),
  then the pitfalls; 5 at first, all on request. A row shows the count of exams and a strip
  with a mark for each year of the exams in view, the first on the start side, filled in the
  years the family appeared. It opens to the method and a button to all the family's
  questions; the first row stands open until the student opens or folds one.
- Every question of a family carries "חוזרת ב-N מבחנים"; a question in two families shows the
  one that reached more exams.
- `?family=<id>` filters Questions to the family, with its method above the results. An unknown id
  is ignored.

### Marks

Always available, with no switch: each question's ⋯ menu sets done, hard and later, each on or
off by itself. Nothing about them shows until the student marks something; from then on the
course header shows the progress and the way back to them, Questions filters by the marks and
Insights shows the study standing. Everything stays on the device, per course. The key `studyMode_<course>` of the old
switch is no longer read.

### Reports of mistakes

The ⋯ menu ends, below a line, with "דיווח על טעות" (the owner, 2026-12-11, option א: no room
taken on the question).
It opens a dialog that asks one thing, "מה לא נכון?", under the exam and the question, answered
in a tap: "הנושא", "הנוסח" or "משהו אחר" (the owner, 2026-12-11: short, plain, nothing to read).
Only what a student sees can be wrong: the answers are never shown, so they are not on the list.
Below them a box is always there, its hint following the answer ("איזה נושא מתאים?", "מה צריך
לתקן?", "מה לא נכון?", and before one "אפשר גם לכתוב במילים שלך"), up to 500 characters. Words
are needed only for "משהו אחר"; words alone, with no answer tapped, are sent as "משהו אחר" (the
owner, 2026-12-12). A second tap on an answer lets go of it. One button, "שליחה", waits for an
answer or words, turns to "נשלח ✓" and the dialog closes by
itself; at the hourly limit or with no connection, a line says so and the form stays for another
try. Escape and a tap outside close it. A report is anonymous, signed in or not: it carries no
account, name or address, and a quiet note beside the send button asks for nothing personal
("נא לא להזין פרטים אישיים", the owner's option D, 2026-12-19: it adds no height). The rules both ends check are in
`shared/report.ts`; the owner reads them in the admin screen ("Admin screen" below), and
nowhere else (the owner, 2026-12-19).

### Study plan

On top of Practice (`src/utils/studyPlan.ts`, what it saves in `planSaved.ts`, `useStudyPlan`). It asks one thing, the exam's
day (from tomorrow to a year ahead), and decides the rest: no settings, no reminders. It is
built over all the course's exams, not the header's filters, so it stays put while the student
looks around.

- **Topics:** every syllabus topic, the most worth studying first (`src/utils/priority.ts`):
  the exams it appears in, each weighing half as much for every 3 years it is older than the
  newest exam (by the exam's date; an exam without one gets no month of its own, only a place:
  with the latest dated exam of its year from an earlier or the same session, else at the start
  of its year), ties broken by points.
  Counting every exam alike was the rule before; the backtest (`npm run backtest`,
  `src/utils/backtest.ts`) chose the recent weighting. For each past exam with at least 8
  before it, the topics are ranked from those before it alone, and the measure is how much of
  it a student who studied the first 5, 10, 15 or 20 could answer: a question counts by the
  share of its topics studied, by points, and where the exam lets the student choose, the best
  questions are taken. On the data of December 2026, mean over the four counts: Discrete 46.7%
  counting alike, 49.4% weighted (40 exams); Linear Algebra 2 59.4%, 61.5% (41); Calculus 2
  83.5%, 83.8% (9, too few to decide by). A test keeps the weighted order from falling more
  than a point behind on a course with 20 exams or more to predict. The same backtest shows
  why the plan covers the whole syllabus: the first 10 topics answer only about 43% of a
  Discrete exam. "Most asked" in Overview and Insights stays a plain count, being a statistic.
- **Finished is the student's call:** the plan never decides a topic is done, whatever was
  solved in it. The student marks it with "סיימתי את הנושא" at the end of its ladder (a toggle; the
  card then shows it checked and struck through, still opening its ladder). The mark never
  moves the plan, which moves on by days: a topic is given once, on a day the student opened
  the plan, and is not given again (the owner's choice, "both"). It feeds the review question.
- **Late in the day** (the owner's choice, 2026-12-12): a new plan built from 18:00 starts
  tomorrow, and the form shows "מתי מתחילים? היום / מחר" with "מחר" pressed; "היום" gives today
  its topics. Starting tomorrow keeps today free, as a day freed in the calendar does
  (`startOn`), so the calendar shows it and it can be changed there later. Changing a plan
  that runs never asks.
- **A topic over several days** (`src/utils/planSpread.ts`; the owner's choice: automatic,
  plus an edit, plus undo). A new plan with days to spare (more open days than topics need,
  each topic counting `LADDER_MIN` questions) gives its first topics, the most worth studying
  with at least 4 questions, two days each, until the spare days run out. In the topic's ⋯,
  "עוד יום לנושא" and "יום פחות לנושא" set it from 1 to 4 days. Each day of such a topic
  goes on from the question the last one stopped at: its ladder is one list, and a day shows
  the next `ladderSize` of it (the questions added with "עוד שאלה בנושא" included). The row
  reads "יום N מתוך M", and the whole plan writes it after the topic's name. Every change can
  be taken back with "לבטל".
- **Phases,** never named on screen (the owner's choice): build, then mix from the middle of
  the plan, then the last days of review: 2 unless the student sets from 0 to 4 under the
  calendar ("ימי חזרה לפני המבחן", minus and plus, the owner's choice), never so many that no
  day of study is left (`reviewDays`, saved with the plan). The middle is when half the plan's topics were
  given on earlier days: by topics rather than by date, so it follows a plan whose missed days
  were spread over the days left. From then on each day also brings one **review question**
  (`src/utils/planReview.ts`): of the topics marked finished, the one given the fewest review
  questions so far, then the one marked first; its first question in ladder order that is not
  on its ladder and was not given for review before (never from a reserved exam, never a
  missing one). None when no finished topic has one left. It is kept through the day, and on a
  new day joins those given. In the card it is one more row of today's list, tagged "חזרה",
  opening the question alone (`…&ladder=<topic>&review=<key>`), as a session of one question
  headed "שאלת חזרה", whose end offers nothing but the way back: no "finished" button.
- **More, when the student wants it** (the owner's choice: as much freedom as the student
  asks for). At the end of a topic's ladder, "עוד שאלה בנושא" adds the topic's next
  question in ladder order that is not on its ladder yet and shows it; the count is saved per topic and
  kept while the exam stays the same, so the added questions stay. Under today's topics,
  "עוד נושא להיום" adds the next topic of the plan to today, and "בחירת נושא" opens the list of
  the plan's later topics to pick one. An added topic counts as given today, like the others.
  Both are links, not buttons, so the day still reads as the plan's.
- **Today's questions one at a time** (`src/utils/planWalk.ts`; the owner's choices): "להתחיל
  את היום" above today's topics opens a walk through every question the day gives, today's
  topics in order with their ladders (added questions included), then the review question; a
  question two topics share is walked once. The screen shows only "שאלה N מתוך M", the topic,
  the question with its marks, and back and next; no time estimates. Next moves only when
  pressed, never on a mark. At a topic's last question next reads "לנושא הבא", and a quiet
  "עוד שאלה בנושא" above it gives one more of the topic first. It is a session like any other
  (see Practice). After the last question, the end goes back to it ("הקודמת") and lists the
  day's topics, each with a quiet "סיימתי" chip, not a button that reads as "go on" (the
  owner pressed a row of them by mistake, 2026-12-12), with "עוד נושא להיום" and "בחירת נושא",
  which walk on to the topic added. Where the walk stopped is saved for the day, and the card
  then offers "להמשיך" at that question.
- **Every change can be taken back** (the owner's choice): moving a topic, taking it out or
  back, marking it finished or not, adding one to today. The card and the walk's end then say
  what was done ("הנושא הועבר.") with "לבטל", which puts the plan back as it was before it,
  keeping where the walk stopped. Only the last change, kept until the next one (in memory, not
  saved); building or deleting the plan forgets it. A deleted plan's own "לבטל" goes after 10
  seconds.
- **Hard comes back** (`src/utils/planHard.ts`; the owner chose a row in today's list and left
  the rules to the student's comfort): a question marked hard returns 1, 3, 7 and 14 days after
  the plan first saw the mark, each gap counted from its last return, and then no more. A return
  that would fall on or after the last 2 days comes on the last day of study instead, since
  those days give every hard question anyway. At most 3 a day, the longest waiting first; the
  rest wait. Taking the mark off stops it. A return counts once the day passes with it given
  (the plan opened that day), like a topic. In the card each is a row tagged "קשה", opening
  the question alone; in the walk they come after the review question. A question not in the
  plan's topics or from a reserved exam never comes back.
- **Editing the plan** (the owner chose all four, behind a ⋯ beside each topic): a topic of
  today moves to tomorrow in one tap, a topic of another day comes to today, any topic goes
  to a day picked from a list of the days of study, and any topic leaves the plan. Moving a
  topic pins it to its day: the other topics still spread evenly around it, a pinned day that
  passed unopened means today, and a day past the study days means the last of them. Today
  keeps the topics it was given, so moving them all away leaves it empty rather than filling
  it again. A topic taken out leaves every day and the plan's middle; "כל התוכנית" lists each
  day's topics with their ⋯, then the topics taken out, each with "להחזיר", which puts it
  back where its order gives it. Changing the exam's day keeps the pins and the topics taken
  out; a new exam starts without them.
- **Settings** ("להתאים את התוכנית", the owner's choices): a fold under the exam's date, closed
  by default, shown when building the plan and on "שינוי תאריך המבחן"; "להתאים את התוכנית" in
  the plan's menu opens it unfolded. Three things, kept while the exam
  stays the same:
  - **Days without study** (`src/utils/planTuning.ts`), on a calendar from this week's Sunday
    to the exam (the next two weeks before a date is chosen; six weeks, then "כל הימים עד
    המבחן"). A tap on a day frees it; a tap on a weekday's name frees it in every week, and
    a day of a free weekday can then be tapped back to study. One saved list of days that
    break the weekly rule serves both ways; a weekday tapped again drops its days from that
    list, so the whole column follows it. The exam cannot be freed; a day of the last 2 is freed
    only by a tap of its own, never by its weekday, and on it the review card says the day is
    free and still offers the review. Under it: the days of study and of review left. The topics spread over the days of
    study only; a topic moved to a free day stays there. When today is free, the card says so
    and offers "עוד נושא להיום", and the day brings no review question and no hard returns. If
    every day is free, every day counts as a day of study.
  - **What the exam covers** ("על מה המבחן?"; the owner, 2026-12-12: any topics, not "up
    to a topic"), for a midterm or a lecturer who taught in another order: "כל הקורס" by
    default, or "רק חלק מהנושאים", which opens the topics as chips by chapter, as the topics
    known are, each chapter with "כל הפרק"; none is picked at first, and until one is the plan
    is on the whole course. The plan then holds only the topics picked (`topicsInScope`); the
    goal's count and the topics known list only those, and a topic known, or marked finished,
    that the exam no longer covers never comes back for review. Saved as `scope`. A plan saved
    with the old "up to a topic" (`upTo`) reads as the topics up to it (`scopeOf`) until its
    settings are saved again. Building or changing a plan for part of the course keeps no exam
    for a simulation, and one for the whole course the default again, unless the student chose
    the reserved exams (see Reserved exams); the form's line says what the plan will keep: a
    practice exam of the whole course is not the midterm, and its questions are worth more in
    the plan.
  - **The goal** ("מה המטרה?"), two choices each with a line on what it means: "ציון 100", the
    default, and "לעבור את המבחן", which keeps the 70% most asked topics
    (`PASS_SHARE`) and leaves the rest out of the days. Under the choice, a line says what it
    would have left on past exams (`src/utils/passCost.ts`; not for an exam on part of the
    course, being measured on whole exams). An exam of 3 topics or fewer has none to leave
    out, so the goal is not asked: each exam against a ranking from
    the exams before it only, the mean and the worst share of the exam its kept topics answer.
    On the real data 70% leaves 87–92% on average and 44–77% on the worst exam; 50% would
    leave 21% on the worst exam of one course, so 70% it is.
  - **Topics already known** ("מה כבר יש לי ביד"), by chapter in syllabus order, the first
    chapter open, each with its count ticked and "כל הפרק". They leave the plan like a topic
    taken out, and are marked finished, so they feed the review question.
- **Reserved exams** are left out: no ladder holds their questions, and a topic left with no
  question to give drops out of the plan. The order of topics still counts every exam, since
  it is a statistic.
- **Days:** the topics not given yet are split evenly over the days before the last 2, which
  are review: the questions marked hard and a simulation ("להתחיל סימולציה", or "להמשיך
  סימולציה" while one runs; see Simulation). When the plan is made in
  those last days, they go to topics. Recomputed from today on every visit: a day the plan was
  not opened gave nothing, so its topics are spread over the days left. Once every topic was
  given, the rest is review.
- **Today:** its topics are kept for the rest of the day; on the next visit on a later day they
  count as given. Each opens its ladder. Changing the day of the same exam keeps what was
  given and spreads the rest again; a plan for a new exam, after the last one passed, starts
  over, finished topics included. A plan saved before topics were given (version 1.6.0)
  starts with none given.
- **The card:** the days left and the exam's day, with the plan's menu, "ניהול" (the owner,
  2026-12-12): change the exam's date, fit the plan, the exams kept for a simulation (the
  settings), and delete the plan. Deleting asks nothing; the card says so with "לבטל" for 10
  seconds, which puts the plan back as it was. Then today's topics with how often
  each is asked (its weighted share of the exams, so the number follows the order), the next
  2 days and the whole plan on request, and a line naming how many exams are reserved (with a
  link to change them before there is a plan; the menu has it after). The header shows the days left and up to 2 of today's topics, in
  place of where to start and what is next. The settings delete the plan too.
- On the exam day itself the card shows the review ("המבחן היום"); after it, the card asks
  for the next exam.

### Topic ladder

What the study plan gives for a topic: a few of its questions, solved in order
(`src/utils/ladder.ts`), in Practice at the address `?tab=practice&ladder=<topic>`. They come from all the
course's exams, whatever the header's filters, never from a reserved exam, and never a question
whose text is missing. Questions mainly about the topic (its `topic`) come before those that
touch it in a part, the newest first (by the exam's date, then the later in the course's list).

1. Typical: the newest question of the topic's recurring family, when at least 2 of
   the family's questions are mainly about the topic (of several, the one with the most such,
   then the one with the most questions).
2. Newest: the next question in that order. Not "from a recent exam": a quarter
   of Linear Algebra 2's topics have no question from the last 3 years.
3. Another type: the next question of a type not on the ladder yet.

Steps left empty are filled with the next questions; a topic with fewer
questions has a shorter ladder. How many a topic gives follows the time (the owner's choice:
the count is not fixed in advance): about 8 questions a day of study, shared by the topics
left over the days open to them, at least 2 and at most 6 a topic (`ladderSize`). Calculus 2's
18 topics over 3 days give 2 each; 12 topics over 6 days, 4. Below 3 the ladder is cut; above,
it goes on with the next questions in ladder order. Outside a plan a ladder holds 3. On the data of December 2026, the ladders start from a
recurring question in 27 of Discrete's 39 topics (77% of their weight), 17 of Linear
Algebra 2's 36 (63%) and 12 of Calculus 2's 17 (91%); 38, 34 and 15 have 3 questions; 32, 35
and 13 mix two types or more.

The screen is a session (see Practice) and says nothing around it (the owner's choice): the
topic's name and its questions in order, one at a time, as cards like any list's, each with its
marks menu; its end has a link to all its questions (`topic=<topic>&reserved=hidden`). The steps above
are how the questions are picked; their names are not shown. No search bar and no filters. The family's "how to solve" is
not shown there (the owner's choice), so the student tries first. An unknown topic in the
address shows Practice's home.

### Reserved exams

Exams kept for a simulation, a real, timed practice exam at the end (`src/utils/reserved.ts`,
`useReserved`). They are managed in the settings, per course, in one row "כמה
מהאחרונים": none ("בלי"), 1, 2 or 3 of the newest, or "בחירה", a hand-picked list of the
course's exams as a row per year, newest first, its sessions as chips that fill in the
reserved colour with a check once kept (the owner's pick, so the list never fills the screen);
a session is named with its semester only where its year has it twice, and numbered where two
are alike even so (`pickByYear`); its full name and day are its tooltip and label. The 4
newest years show, with any year holding a kept exam, then "שנים קודמות"; and
"בלשוניות מבחנים ושאלות": "מוסתרים", "מכוסים" or "גלויים", the default first. The default is the 2 newest
by the exam's date (`dd.mm.yy`; with none, by year, then by place in the list). Until the
student changes it nothing is saved, so a new exam added to the site becomes reserved by
itself, except that a study plan for part of the course keeps none (see Study plan), saved
as the plan's (`midterm`), so that a plan for the whole course brings the default back
(`settingForScope`); a hand-picked list stays as picked, minus exams the course no longer has.

- The study plan never uses them (see Study plan). Its link to a topic's questions leaves
  them out (`reserved=hidden`, the Questions filter below).
- By default they are left out ("מוסתרים", the owner, 2026-12-12; a setting saved before
  then with no view of its own reads as "מוסתרים" too, and "מכוסים" is saved as `cover: true`).
- "מכוסים" lists them, with a "לסימולציה" tag and a lock, in the exams list, on the
  exam's paper and by each question's source, and their questions' text is covered: blurred,
  and out of reach of the keyboard, screen readers and text selection (`inert`), until the
  student shows it: a tap on the blur ("לחיצה להצגה") or the round eye beside the question's
  ⋯, one question at a time in Questions, every question at once on an exam (its eye sits in the
  paper's head). Its topics, type, points and source stay in view. Shown, the same eye, crossed
  out, covers it again ("הסתרת השאלה", "הסתרת השאלות"): one control, always in one place.
  Shown text is not remembered: a reload covers it again. The blurred text is
  still in the page, which keeps a question's length in view: it guards against a glance, not
  against a student who sets out to read it.
- "גלויים" lists them as any exam, with the tag but nothing covered (`open: true`; with
  `hide` too, leaving them out wins).
- "מוסתרים" leaves them out of both lists; an exam's own address still
  opens it, covered. A count in Overview or Insights includes them, so the questions it opens
  show them covered (`reserved=covered`), as many as it said. Wherever they are left out, the count above the list says so ("בלי
  מבחני הסימולציה").
- **The settings decide, the filter adjusts on the spot** (the owner's rule: one stored
  choice, never two places that change it). The settings' row is the default for both tabs
  and the only one saved. The Questions filters end with "מבחני סימולציה":
  "מוסתרות", "מטושטשות" or "גלויות", the settings' one marked with a dot, and then "נושאים שלא
  בחומר": "מוסתרים" (the default, its dot) or "מוצגים", the same chips (the owner, 2026-12-12:
  one look for every filter). A change there is
  for this view alone: it is in the address (`reserved=covered|open|hidden`), so Back and
  "ניקוי" undo it and a shared link shows the same; the settings never change. Choosing the
  marked one again follows the settings. The study plan's old `hideReserved=1` reads as
  `reserved=hidden`. Exams has no such filter (the owner's choice): the settings and the
  paper's eye are enough there. It replaced "hide the
  latest year", and the old addresses (`hideLatest=1`, `examHideLatest=1`) are ignored. With nothing reserved the
  settings' switch and the plan's line are gone.
- The heat map, Insights and the header's numbers count every exam; they show no question's
  text.

### Simulation

A whole exam in real time (`src/utils/simulation.ts`, `useSimulation`; the owner's choices).
It opens in Practice, from its card there and from the plan's last days, at its own address,
and shows one of three screens by what is saved.

- **The exam's shape** is written once per course, in `EXAM_FORMAT.shape` of its `config.ts`
  (or once per lecturer, in `EXAM_FORMATS`: the lecturer the student chose, else the latest
  exam's; or the exam the student described, part by part, each keeping to its chapters, types,
  form and topics):
  its length in hours and its parts, each with its questions by chapter, how many are answered
  (`choose`) and what the part is worth. A part may keep to some types (`types`) and to
  one answer format (`form`: open, American or multiple choice), as a paper whose last part
  is closed does, and to some topics (`topics`, only from an exam the student described). When the format changes, only it changes; the
  Overview's exam card takes its length from it. `courseData.test.ts` checks every chapter is
  the course's, every count is above 0, `choose` is no more than the part's questions and the
  parts are worth 100 or more. The shapes now follow each course's newest exam.
- **Before:** the exam to sit, "מבחן מלא" (composed) by default, or one of the reserved exams as
  it was set (a quiz has its own screen, below); for the composed one, its shape, which the student may change for this time only (−/+
  per chapter, up to what the chapter can give; "לצורה הרגילה" restores it; a part answers no
  more than it holds, and a question keeps its worth); when the plan's exam covers part of the course,
  "על מה?" (a full exam only): "כל הקורס" by default (the shape is the whole exam's), or "רק הנושאים של
  התוכנית (N)", which leaves the other topics out of the composing; and the time, the shape's by default.
- **A quiz** ("בוחן", the owner, 2026-12-11): an exam of its own, made to start in one tap.
  Its row on the Practice home has one topic chosen already (the plan's first topic today,
  else the topic most likely to be asked; `quizDefaultTopic`) and "להתחיל": four questions on
  it, untimed. The hard questions' row ("בוחן") and a topic's ladder end ("בוחן על הנושא")
  start one at once too. "להתאים את הבוחן" opens the quiz's own screen (`sim=1&simOn=<topics,…>`,
  `quiz` for all, `hard`), kept short: topics as chips by chapter (`TopicChips`, shared with the
  plan's known topics; the chapter of a chosen topic opens, and "כל הפרק" takes it whole); with
  none chosen it is on every topic, the most likely first, and a line says so. "רק שאלות קשות
  · N" (when any can be drawn) narrows it to the questions marked hard. "מספר שאלות" (−/+, 4 by
  default, up to 10 or what there is); each question is worth the same, out of 100. It runs
  untimed, the clock only counting up, unless "עם זמן" is ticked: then the course exam's time
  a question for each, in fives, until the student sets it (`src/utils/shortExam.ts`). On one
  topic, the questions whose own topic it is first, then those that touch it, newest first; on
  several or all, a question whose own topic was asked for first, by the most likely topic, a
  topic not asked yet first, then the newest; each way first not solved and not in an earlier
  simulation. A question across chapters may be drawn, as no shape asks for a chapter; a
  reserved exam never. None of these shows while a simulation runs.
- **Summed up:** above "להתחיל", for a full exam or a quiz, one line: how many questions, in a
  quiz what each is worth, and the time ("4 שאלות · 25 נק׳ כל אחת · 1:30 שעות"). The
  explanation lives there, not beside the controls.
- **Composing:** for each place of the shape, a whole question in that chapter alone, of the
  part's types and answer format, from an exam not reserved: of the topic most likely to be asked (`topicPriority`) that this exam has
  not asked yet, the newest. First a question not solved and not in an earlier simulation,
  across the chapter's topics; then one not solved; then any. A chapter with more places than
  topics asks a topic again. The questions given are saved (up to 300), so the next
  simulation gives others, with no chance involved.
- **During:** only each question's number, text and points, by part with "ענו על N מתוך M";
  no topic, type, mark or link. A clock above counts on from the saved start, so closing the
  page does not stop it, as in a real exam; there is no pause. When the set time is up: "הזמן
  נגמר." with "לבדיקה" and "עוד קצת", which hides the notice while the clock runs on.
  "סיימתי" ends it early.
- **Checking:** each question now with its topic, and "פתרתי", "חלקית" or "לא". The estimated
  grade counts a question solved at its points and half solved at half, the best `choose` of a
  part, out of 100, or out of what a smaller shape can give, and the time it took. Under them,
  the topics of the questions not fully solved, each opening its questions, with "להוסיף
  להיום" while the plan is studying. "לסיים" marks the questions solved done and the rest hard,
  so the plan brings them back (Study plan, "Hard comes back"); a question solved is no longer
  hard. It returns to Practice.
  "חזרה למבחן" goes back to the exam, the clock running on from the same start.
- **Cancelling:** "לבטל את הסימולציה", during the exam or the check, asks once in place
  ("לבטל בלי לסמן אף שאלה?") and then throws the simulation away: nothing is marked, and a
  composed exam gives its questions back, so the next one may draw them again.

### History

"ההיסטוריה שלי" (the owner, 2026-12-23; `src/utils/history.ts`), a row among Practice's ways
once there is something in it, with how many there are and the last grade. It opens a screen of
its own (`history=1`): the simulations with their grades over time (a bar each, the last 7),
then the plans; each opens on its own address (`history=<id>`).

- **A simulation** is kept when its check is closed ("לסיים") with at least one question checked:
  its grade, how long it took, and how each question went, with its text on request. A quiz is
  not kept: its grade, on a few questions of one topic, does not compare. One cancelled is not.
- **A plan** is kept when it is deleted, or replaced once its exam has passed: its dates, and which
  topics were finished and which were left. One never followed (nothing given on an earlier day and
  nothing finished) is not. Undoing the deletion takes it out again.
- **All are kept,** until the student deletes one, which asks first. Only past what an account takes
  for one value (`MAX_VALUE_CHARS`, over 75 simulations) do the oldest drop off.

### First-visit guide

Four short steps over the course page (`src/components/layout/Guide`, `useGuide`), each
lighting up what it speaks of while the rest of the page is dimmed, with its card at the
bottom so it never covers the lit part: what the site holds and its tabs (the tab bar), the
two header filters that narrow every tab (the filters), and the study plan
in Practice (its tab), and the marks of a question (a picture of
them). A step is added only for a big feature a new student would not find alone. Next, skip, or Escape; the last step's button starts.

It opens by itself only on a first visit: never closed on this device (`guideSeen`) and no
course opened before (`lastCourse`), so students from before it do not meet it. Closing it in
any way remembers it. The settings show it again ("הצגת המדריך שוב"), through its address.

## 4. Offline copy and installing

**The first visit is kept light** (issue #30). The page's first script (`src/start.ts`) is
small and asks the server for the courses while the site itself is still on its way. A
course's page, each of its tabs, KaTeX, the admin and the privacy pages are files of their own.
On a course's address the course and the tab it names are asked for at once, and the other tabs
once the course shows; elsewhere all of them follow the course list, so they never slow the home
page and a course still opens at once (`src/pages/tabFiles.ts`). A tab that shows formulas is
drawn once KaTeX is here, so nothing jumps; Overview, where a shared link opens, shows none and
does not wait. A tab whose file does not come says so in its place, with a way to try again.
Heebo is one file for each script with every weight in it, and the Hebrew one is asked for with
the page, so the text is drawn once. CI holds the download to a budget (`scripts/size.ts`).

`public/sw.js` saves the page, its scripts (those not needed yet too), its stylesheets, the icons and the woff2 fonts the
stylesheets use (every browser with a service worker reads woff2; the older formats would add
1.4 MB). What it keeps of the courses is in section 6 and under "Course access". The page is the saved copy, at once, so a refresh never waits for the network (the owner,
2026-12-23); a fresh one is asked for meanwhile. **So a release shows the second time the site is
opened after it:** the first brings it, whole, and the next shows it. The files of the release
before stay until the one after, for a page still open on them, and a refresh downloads nothing
the device has. A page is saved only if it really is the site, so a host error page never replaces it. With the web
manifest, this lets the browser offer to install the site as an app; there is no button of
ours. The approach is the Pantheon's, shared across projects.

## 5. Addresses

Hash addresses, so GitHub Pages serves every one of them.

| Address                            | Screen                                      |
| ---------------------------------- | ------------------------------------------- |
| `#/`                               | Course picker                               |
| `#/course/<id>`                    | A course, Overview                          |
| `#/course/<id>?tab=<tab>`          | `practice`, `exams`, `search`, `insights`   |
| `…&topic=&chapter=&type=&q=…`      | Questions filters, values comma-separated   |
| `…&family=<id>`                    | Questions, one family of recurring ones     |
| `…&examYear=&examMoed=…`           | Exams filters                               |
| `…&reserved=covered\|open\|hidden` | Questions, the reserved exams for this view |
| `…&ladder=<topic>`                 | Practice, a topic's ladder                  |
| `…&at=<key>` or `…&at=end`         | Practice, a session's question, or its end  |
| `…&walk=<key>` or `…&walk=end`     | Practice, today's walk, one question (plan) |
| `…&ladder=<topic>&review=<key>`    | Practice, the day's review question (plan)  |
| `…&exam=<code>`                    | Exams, the open exam                        |
| `…&tab=practice&sim=1`             | Practice, the simulation                    |
| `…&tab=practice&pick=1`            | Practice, the choice of topics              |
| `…&tab=practice&history=<id>`      | Practice, the history; `1` for its list     |
| `…&tab=practice&hard=1`            | Practice, the questions marked hard         |
| `…&tab=practice&sim=1&simOn=<t>`   | Practice, a quiz on a topic, or `hard`      |
| `…&activeLecturer=`                | The header's lecturer filter                |
| `…&guide=1`                        | The first-visit guide, open                 |
| `…&settings=1`                     | The settings, open; Back closes them        |
| `…&tab=search&filters=1`           | The phone's filter sheet; Back closes it    |

## 6. Course data

What a course must hold to be added, and what it should hold for the site to show everything.
The shape is `Exam` in `shared/courseTypes.ts`; the data lives in paperfetch, where a new course
starts with `npm run scaffold:course` (README, "Adding a course").

**Loading.** The site loads the course list and each course from the server (SERVER.md, "The
courses") when a page needs them, once per visit.

- **What the device has is shown first** (the owner, 2026-12-23: no loading on a refresh): the
  list as it last came, and the course's copy. The server is asked meanwhile. A new list takes its
  place on the screen; a changed course shows the next time it is opened, so nothing moves under a
  student in the middle of a question; a course the server refuses goes from the screen at once.
- **A course this session keeps is asked for by its tag** (`If-None-Match`), so one that did not
  change is not downloaded again.
- **On a refresh the first drawing waits for the course's copy,** up to 0.6 seconds, and until then
  the browser keeps the page as it was (`src/main.tsx`). The Questions tab draws its first 8
  questions and the rest right after.
- **A loading screen** is for what the device does not have: the shapes of the page to come, in
  their places, fading in after 0.3 seconds (`Skeleton`), so what comes quickly shows none. When the
  server cannot be reached and there is no copy, a line that says so and "לנסות שוב".
- **Offline copies:** the service worker keeps the list and, for a guest, every open course it
  names, saved whenever the list comes, so all of them open offline.

**Required.** `npm run check` fails without them (`src/courses/__tests__/courseData.test.ts`).

| What             | Rule                                                                         |
| ---------------- | ---------------------------------------------------------------------------- |
| Course           | Name, short name, number, university; chapters with a key, label and colour  |
| Topics           | In syllabus order; those that left the syllabus marked excluded              |
| Question types   | Each with a label and a kind                                                 |
| Exam             | A unique code, a year from 1990 to this year, a session, at least a question |
| Question         | An id unique in its exam; a chapter (see below); its text                    |
| Type and topic   | Written once: on the question, or on every part when it has parts (below)    |
| Secondary topics | Declared topics only, on the question or its subparts                        |
| Subpart points   | Together no more than the question's points                                  |
| Parts            | Point only at questions of their exam                                        |
| Families         | A unique address-safe id; real questions, each once, from 3 exams or more    |
| Text             | No notes for the data, no LaTeX outside formulas, no answer at its end       |
| Arrows           | An implication between words and a formula is ⟹ in the words, not in $…$     |
| Practice         | An exam shape its chapters can fill; a topic with a ladder (exams reserved)  |
| Source           | If set, a library file name of this course, each once                        |

**Recommended.** The site works without them and hides what they would enable.
`npm run data:report` lists what each course lacks, and CI prints the list on every run
(`src/courses/completeness.ts`).

| What                                       | Enables                                                          |
| ------------------------------------------ | ---------------------------------------------------------------- |
| Points on every question                   | Points per topic, "how much to learn", chapter weights by points |
| The text of every question                 | The question everywhere (a lost one shows a note)                |
| Lecturers of every exam                    | The lecturer filter                                              |
| The date of every exam                     | The order of exams within a year                                 |
| Parts of every exam                        | The paper by parts, "answer N of M"                              |
| Every exam checked against its PDF         | The "checked" mark (`verified: true`)                            |
| No question left to check (`check`)        | Trust in those questions; `check` says what to look at           |
| Families of recurring questions            | Recurring questions in Insights and on each question             |
| 4 exams or more in recent years and before | What rose and fell; how questions are asked now                  |

### A question's tags

A question is tagged where it asks: a question without parts carries its type and topic; a
question with parts carries none, and every part carries its own (the owner, 2026-12-17). So
a tag is written once and the question can never disagree with its parts; the type in
`QuestionEntry` enforces it. Wherever the site asks whether a question is of a type or about
a topic (the filters, the card, the counts, the simulation's parts, the syllabus), it asks
every part. Where one value is needed (its colour and first chapter, its rung in a topic's
ladder, its line in a simulation's result) it is the first part's, the paper's order
(`examsWithChapters`). Secondary topics (`topics`) stay on the question: tools the solution
needs, not a part's subject.

### Full wording

A question's `summary` is the short form every list shows. Its `wording` is the paper's own,
copied from the source PDF in every course, newest exams first (the owner, 2026-12-17): the
opening (`text`, one line per line of the paper) and each part by the same id as its tagged
part ("א", or "א.i" for an item under a part), so a filter singles out the same parts in
either form. Wording keeps the paper's words, formulas and order, with the point headings and
the exam's instructions left out. A card with a wording offers "לנוסח המלא" and "לתקציר" back in its ⋯ menu, per card (the
owner, 2026-12-18: nothing under the text), starting from the full wording or the summary as the settings' "שאלות"
say (the full wording by default; the owner, 2026-12-18); a covered question offers neither until
shown. There is no whole-exam switch (the owner removed it, 2026-12-18): each card turns by
itself. Printing is always the paper's wording
(the owner, 2026-12-18). A simulation shows the wording where there is one, as the paper did. The course-data
test checks that every tagged part is worded once and that every formula renders.

### Figures

A drawing of the paper (a graph, a board, a diagram) is redrawn, not cut from the scan (the
owner, 2026-12-18): a wording's `figure` is a list of marks, nodes, edges between them, free
lines and labels, in the figure's own units (`Figure` in `shared/courseTypes.ts`), drawn by
`QuestionFigure` in the text's colour, so it is sharp at any size and follows the theme. It
stands where the opening has the line `@figure`, and its `label` describes it in words for a
screen reader. Labels are set like the text: Hebrew, or a formula between `$`. The course-data
test checks that a figure has its line, a description, edges between nodes it has, and every
mark inside it. Six questions have one (Discrete Mathematics 2006, 2007, 2017, 2021 and 2023;
Calculus 2 2020).

### Question types, the same in every course

One definition for every course (the owner, 2026-12-17), taken from Discrete Mathematics:

- "הוכחה מהקורס": a theorem or lemma proved in the course, by its content whatever the paper
  calls it, with its definitions, or a bare definition.
- "הוכחה": a proof of a stated fact.
- "הוכח או הפרך": a yes-or-no claim that needs a proof or a counterexample, about a family of
  objects or a given one ("האם $G$ מישורי? הוכיחו").
- "חישוב": the answer is a number, a formula, a list, a drawing, a value, a limit, a radius or
  an integral, or a yes or no read off a given object by computing (degrees, a limit, a finite
  check), even when the question asks "האם" or "הוכיחו".
- A closed question takes the type of what it asks: a value to choose is "חישוב", a statement
  to judge "הוכח או הפרך".

### Chapters from topics

A course whose chapters are parts of its syllabus names each topic's chapter once, by listing
its topics under their chapters (`TOPIC_CHAPTER` in its `topics.ts`), and its exams name no
chapters: a question belongs to its topic's chapter, and to those of its parts' topics, the
first part's first (`examsWithChapters` in `src/utils/examChapters.ts`). Its secondary topics are
tools it uses and add no chapter. So a topic and a chapter can never disagree. A course whose
chapters are the parts of its exam paper names each question's chapter in its exams. All three
courses are of the first kind; Calculus 2's chapters were the parts of Prof. Last's paper
until it moved to the syllabus (issue #19), since other lecturers split the paper otherwise.

### Exam codes and renaming

An exam's code is `<year><w|s>_<moed>_<form>`: the year, the semester (winter or spring), the
moed (א, ב, ג) and the paper's form (I, II). A code is part of every question's key, which is
saved on the device and sent with a report, so it is never reused. A course that renames an
exam, a topic, a question type or a question's id lists the old name and the new one
(`RENAMED` in its `config.ts`). On every start, before anything reads them, the site rewrites the old names in
what it saved and in the address it opened with, or that is opened in a tab already open
(`src/utils/renames.ts`); the Worker still accepts a report that names an old key. A new name
never equals an old one, so this can run any number of times (a test checks both). Every
course follows the scheme (`examCodes.test.ts`). Calculus 2's question ids are the paper's
numbers, after the part when the paper has parts (`ג6`), so its part ג of 2006, numbered from 1
before, was renamed. Discrete Mathematics' "מועד קיץ" papers are the spring semester's (`s`).
Topics and types share one map of old names, so an old type is never a current topic (a test
checks it): Discrete Mathematics' old type "recurrence" is not renamed, being still a topic.

### A cancelled part

A part struck out on the exam day (`cancelled: true` on its subpart) stays in the question as
the paper printed it, struck through and muted, with a small info button beside it that opens
one line saying it was cancelled. No tag: the owner wanted it quiet (2026-12-18). It counts
nowhere: its topic and type leave the question's tags and head, and its points leave the
points per topic.

### Gaps in the sources

Some data cannot be completed from the papers at hand (the owner, 2026-12-18). The site
already shows each gap: a missing question shows a note, an exam not checked against its paper
has no "checked" mark, and an exam without a date sorts last in its year. What is missing, and
what would close it:

| Course               | Exam             | Missing                                         | Closes it                   |
| -------------------- | ---------------- | ----------------------------------------------- | --------------------------- |
| Calculus 2           | 2017 spring B    | questions א1, א2, ב3, ב4; the date; not checked | the paper                   |
| Calculus 2           | 2006 spring A, B | the date                                        | a paper with a date printed |
| Linear Algebra 2     | 2018 spring B    | question 5 (the library scan skips it)          | another copy of the paper   |
| Linear Algebra 2     | 2026 winter B    | points per question; not checked                | the paper                   |
| Linear Algebra 2     | 2006 B           | the date (none printed on the paper)            | nothing                     |
| Discrete Mathematics | 2006 winter A    | the date                                        | a paper with a date printed |

`npm run data:report` counts the same gaps. Not every exam is divided into parts ("answer N of
M"); the paper still shows, and that is accepted. Each course's topics against its current
syllabus is issue #24.

### Discrete Mathematics: what a question's tags mean

- **Chapters** follow the syllabus of 2025/26 (course 80181), in four: א foundations (logic,
  sets, relations, functions, cardinality), ב counting (arrangements, the "fourth problem",
  binomial and multinomial, lattice paths and reflection, Catalan, inclusion–exclusion), ג
  pigeonhole, induction and recursion, ד graph theory. Growth rates, Euler's φ, divisors,
  divisibility, generating functions and stable matching left the syllabus.
- **Type** as in "Question types, the same in every course". "אמריקאית": circle
  the one right answer (2018–2020, 2022–2024 and most of 2006); "רב-ברירה": judge every item
  (2007, 2009, 2012, 2021 and a few questions of 2006).
- **Main topic** is what the grader checks; **secondary topics** are the tools the solution
  needs. "הבעיה הרביעית" is identical objects into distinct cells: nonnegative integer
  solutions, multisets, and balls in a row counted by their gaps; with bounds on the cells it
  is inclusion–exclusion with the fourth problem as a tool. "סידור בשורה עם חזרות" is a
  multiset in a row. Splitting people into unnamed groups or pairs is arrangements and
  combinations; into named groups of fixed sizes, the multinomial.
- **Merged topics.** Set identities into sets; countable sets and Cantor's diagonal into
  cardinality; Fibonacci and Hanoi into recursion; the reflection principle into lattice
  paths; Euler's formula and polyhedra into planar graphs; Hall's theorem into matchings.

### Calculus 2: what a question's tags mean

- **Chapters** follow the syllabus of 2022 and 2026 (course 80132), in four: א what is completed
  from Calculus 1 (lim sup, uniform continuity with Heine–Borel, derivatives with the mean value
  theorems and convexity, L'Hôpital), ב series, ג the integral (Riemann, Riemann sums, the
  fundamental theorem, techniques of integration, improper integrals, bounded variation), ד
  sequences and series of functions, power series and Taylor. Multivariable calculus (to 2009)
  and the applications (curves, areas, Fourier) left the syllabus. The 2024 and 2025 syllabi
  teach the units in another order; the chapters do not follow them.
- **Type** as in "Question types, the same in every course"; a question with parts is
  tagged part by part (see "A question's tags").
- **Closed questions.** "אמריקאית": one right answer of four, 2006–2012. "רב-ברירה": the
  yes-or-no part of 2013 and Prof. Last's part ג from 2017 (mark every true statement; 2017
  has no library file and is taken to be like the rest). A true-or-false part that asks for a
  proof (2014–2016, 2020) is "הוכח או הפרך" and open.
- **Main topic** is what the grader checks; **secondary topics** are the tools the solution
  needs. A limit of an integral with variable bounds is the fundamental theorem (L'Hôpital
  secondary when the limit is a 0/0 quotient); $\sum a_nb_n$ taken term by term (Dirichlet,
  Abel) is basic series, and the product of series is only the Cauchy product and Mertens; the
  value of a definite integral is techniques of integration; a limit of sums read as a Riemann
  sum is Riemann sums.
- **Not in the library.** 2017 and 02.02.26 have no library file yet: their questions come from
  earlier releases and are not marked checked. The scan of 10.08.21 lacks its last page
  (questions 11–13, kept as missing) and that of 27.01.22 its last page (questions 13 and 14
  kept from earlier releases, with a `check`).

### Linear Algebra 2: what a question's tags mean

- **Type** as in "Question types, the same in every course".
- **Main topic** is what the grader checks; **secondary topics** are the tools the solution
  needs. A similarity question takes the method as its main topic (Jordan form,
  diagonalization, the characteristic polynomial) and similarity as secondary; an orthogonal or
  unitary diagonalization is not also tagged diagonalization.
- **Diagonalization** ("לכסינות") is whether and when: the conditions, multiplicities, the
  minimal-polynomial test; "לכסון: חישוב P, D" is finding the matrices.
- **Projection and reflection** ($f^2=f$, $f^2=I$, without an inner product) belong to chapter
  א; the orthogonal projection to chapter ג.

### Account

Signing in is optional (the owner, 2026-12-18): a guest keeps everything on the device, as
before. A round person icon beside the settings, named "התחברות" (the owner, 2026-12-20: an
icon, not the word), signs in with Google, and nothing else: no other kind of
account, no password. Signed in, a circle with the first letter of the name stands in for the
gear and opens the account menu (the owner, 2026-12-19, like a browser's profile menu): the
name, "הגדרות", "מסך ניהול" for the admin (not on
the admin screen itself), and "התנתקות". Escape, a press outside or a choice closes it. There is no
"connected" or "synced" status: syncing is silent.

- **One source.** A signed-in student's progress lives in the account on the server. Synced:
  every name a course saves under (`COURSE_DATA_KINDS` in `shared/account.ts`: progress, marks,
  the plan, the simulation, the history, the reserved exams, the exam format, the year range). The theme,
  the wording, the course last opened and the guide stay with the device.
- **The device keeps a working copy,** so the site opens at once and works offline. Every save
  is queued (`pending`) and sent 1.5 seconds later, in batches of 100; a send that fails waits
  for the next save, the next opening or the browser coming back online, and the student is
  not told. The site reads the account when it opens and whenever it comes back to view; the
  account wins, except for what this device changed and has not sent (`src/account/merge.ts`).
- **First sign-in on a device, merged by kind** (the owner, 2026-12-19; `combine` in
  `src/account/merge.ts`): nothing is lost and nothing is asked. Answered questions
  (`progress_<course>`) are the union of both; marks (`labels_<course>`) the union for each
  question; the history (`history_<course>`) every entry of both. Every other kind is a choice (the plan, the simulation, the reserved exams, the
  format, the years): the account's wins, and the device's goes up only where the account has
  none.
- **Signing out** sends what waits, ends the session on the server, and removes the account's
  progress from the device; the settings stay. When what waits cannot be sent (no connection),
  it stays signed in and keeps it, and the menu says "אין חיבור, נסו שוב" (the owner,
  2026-12-20): signing out then would lose the latest changes.
- **The name** (the first name Google gives, at most 40 characters) is kept on the device only;
  the server keeps an HMAC of the Google id (SERVER.md, "The pepper") and nothing else about
  the person. No picture.
- **Idle accounts go.** Every signed-in call marks the account as used; one unused for 24 months
  is deleted with all it holds (SERVER.md, "Deletion on time").

### Course access

Each course has two settings on the server, which only the admin changes (issue #26; the
rules in `shared/access.ts`, both ends check them):

| `access`    | Who opens it                         | In the list                   |
| ----------- | ------------------------------------ | ----------------------------- |
| `public`    | everyone                             | open                          |
| `signed-in` | any signed-in student                | locked "למחוברים" for a guest |
| `invited`   | a student the admin granted, by code | locked "בהרשאה" for others    |
| `closed`    | nobody but the admin                 | not listed                    |

and `wording`: `full` (the papers' wording for whoever opens it), `signed-in` (the wording for
signed-in students, the summary for guests) or `summary` (the summary only). Every course is
for signed-in students (the owner, 2026-12-19): the courses there were then, and every course
published for the first time, start `signed-in`; only the owner adds courses. Publishing never
changes either setting.

- **A locked course** opens a page of its own at its address, short and with no paragraph of
  explanation (the owner, 2026-12-19): the lock, the course's name, what is needed and one
  action, then "לכל הקורסים". For a guest, "נדרשת התחברות" and "התחברות עם Google", which comes
  back to the course; signed in without a grant, "נדרשת הרשאה", the student's account code
  with a copy button and "שליחה במייל" (a mail to the support group with the code in it). No
  content of the course is sent.
- **The account code** (`xxxx-xxxx-xxxx`, the first 12 hex digits of the stored account id) is
  in the settings' part "החשבון" with a copy button, under the name. It is not a secret and signs nobody in:
  it only names the account to the admin.
- **Saved progress of a course that became locked stays whole** on the device and in the
  account, and is in "הורדת הנתונים שלי"; it is shown again once the course opens.
- **Offline,** the service worker saves public courses only (`no-store` on every other; it
  deletes a copy the server refuses or the list locks). A signed-in student has the courses they
  opened: the site keeps each in a store of its own (`src/account/courseCopy.ts`), named by the
  hash of the session so no other account reads it, and shows it at once while the server is
  asked (section 6, "Loading"). A course's copy goes when the server refuses it or the list locks or drops
  it; every copy goes on signing out, on deleting the account and when the session is refused.

### Admin screen

`#/admin`, reached from "מסך ניהול" in the account menu (the owner, 2026-12-19: a shield alone
in the bar was not clear), shown to the admin only and not on the admin screen itself, which
has a round back arrow ("חזרה") before its heading, back to where the admin came from (the course list when opened at its address). Dense: the counts in one narrow row
of three equal columns (on a phone too), then the courses and the reports, two sections apart,
each a heading over its own card; the reports' heading shows how many wait. Shown to an account whose code is
in the Worker's `ADMIN_USERS` (SERVER.md, "Admin"). Anyone else who opens the address gets "המסך הזה
למנהל האתר בלבד." and nothing from the server. It holds:

- **Counts,** from tables that already exist and nothing more (the owner, 2026-12-19): accounts,
  accounts used in the last 30 days, reports waiting.
- **Courses,** each with its `access` and `wording` menus (the wording as "מלא", "למחוברים",
  "תקציר בלבד", short enough for a phone). Its grants (a code to add, and the codes already
  granted, each with a remove button) show only for a course open by invitation, or one that
  still holds grants, so none is forgotten. An unknown code says "אין חשבון עם הקוד הזה." Who
  sees a course is too weighty for a slip of the finger (the owner, 2026-12-19): the two menus
  are a draft until "שמירה", with "ביטול" beside it and no other words. A grant is added and
  removed at once.
- **Use** ("שימוש באתר"): the visits of the last 7 and 30 days, and for the 30 days a table of what
  was opened, a column for each course ("Counting use" below). A Worker that sends none hides it.
- **Reports,** newest first, up to 500: the course, the question (a link to it), the kind, the
  words and the time; "טופל" marks one handled (and back), "מחיקה" deletes it. Handled ones stay
  in the list, quieter, with a "טופל" tag.
- **Errors on devices** ("תקלות במכשירים"), the last met first, up to 200: how many devices, whether
  the screen fell, where, when, the message, the version, the browsers and the place in the file.
  Only those more than one device met, the rest behind a button. "מחיקה" deletes one; met by another
  device, it comes back.

### Counting use

How many come and what they open (the owner, 2026-12-23; issue #31), so that what to build next is
not a guess. The least that answers it, and no tool of others:

- **What is counted:** a visit, a visit signed in, and in each course that it was opened, each tab
  but Overview, a study plan on the device, and a simulation under way (`shared/usage.ts`).
- **Once a day for each device.** The device remembers what it counted today (`counted`) and sends
  only what is new; the server adds one to the day's sum. So a sum over a week is of device-days,
  not of different people: how many different people came cannot be known without an identifier, and
  there is none. A day is a UTC day, on both ends.
- **Not counted:** the admin's own visits (once this device knows it is the admin's), a browser that
  sends Global Privacy Control or Do Not Track, a device that cannot save, a visit with no
  connection. So the numbers are a little low.
- Kept 400 days, to set one exam season beside the last.

### Errors on students' devices

The site tells the server when it fails on a device (the owner, 2026-12-23; issue #31): an error
that brought a screen down (`ErrorBoundary`), one nothing caught (`src/start.ts`), and a course whose
data the site could not read (`useLoaded`). No mail and no notice: a list on the admin screen.

- **What is sent:** the error's kind and message, the place in the site's file, the screen, the
  version, the browser with its major version, and the system. The message is cleaned on the device
  and again on the server (`cleanMessage`): quoted text, addresses, long numbers and Hebrew go, since
  a browser may quote what the student wrote.
- **Not a flood:** a device sends an error once per version, and 20 different ones at most; the
  server counts the same message, file and version in one row, so the count is of devices. Browsers
  word some errors differently, so one fault may take a row for each family of browsers.
- **Not ours, left out** (`src/utils/errorReport.ts`): offline and cut requests, a file of an older
  release, extensions, scripts not of the site, a page the browser translated, blocked storage, and
  browsers older than the build supports. What cannot be told apart this way shows by its count: one
  device alone.
- The code that sends is downloaded only when there is an error.

### Footer

Two short lines, centred (the owner's design C, 2026-12-19): where the data comes from and what it
is for on the first, "פרטיות" and the version in smaller type on the second, parted by `·`.

### Privacy page

`#/privacy`, linked from the footer and given to Google as the app's privacy policy: the
owner's shorter text (2026-12-19), with an opening paragraph, one table of what is kept, why,
where and for how long, a note, and seven sections. The operator is named as "מפעיל האתר", never a person (the
owner), with the support group's address. The texts are `PRIVACY` in `src/strings.ts`, written
with `**bold**` and `` `code` `` runs that `src/utils/richText.ts` renders as text; a code run
that is a mail address is a link. On a phone each table row stands as a card, every cell under
its heading. The facts are SECURITY.md's and SERVER.md's: a change there that a student would
care about changes the page too, and its date.

### My data

Two buttons under "הנתונים שלי" in the settings, for a guest and a signed-in student alike.

- **"הורדת הנתונים שלי"** downloads `pastpaper-data-<date>.json`: everything the site saved
  under its names, readable, with the version and the date (`src/account/exportData.ts`).
  Signed in, the account is read first, so the file is the account's. The session token and
  the queue of unsent changes are left out: the file may be passed on.
- **Erasing the progress,** "מחיקת ההתקדמות שלי" (the owner asked for narrow, careful wording,
  2026-12-18): as a guest, this browser's; signed in, the account's and so every device's, and
  the account stays.
- **Deleting the account,** a separate button only when signed in (the owner kept the two
  apart, 2026-12-19): "מחיקת החשבון וההתקדמות שלי" deletes the account itself, its progress and
  every session of it on the server, then signs this device out and clears it; other devices are
  signed out at their next call. The standard for what cannot be undone: the dialog says what
  goes, Cancel has the focus, and the red button stays off until the word "מחיקה" is typed. If
  the server cannot be reached nothing is deleted and the dialog says so. Either way it removes
  only the synced names above, never the settings or another site's names on the shared origin;
  the page then restarts at the home address.
