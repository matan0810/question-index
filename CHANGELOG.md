# Changelog

All changes a user or the owner would notice are recorded here. The format follows
[Keep a Changelog](https://keepachangelog.com/), and versions follow
[Semantic Versioning](https://semver.org/).

Versions up to 0.6.1 were numbered in December 2026, after the fact, from the git history
(each at the commit it describes); nothing was tagged at the time.

## [Unreleased]

### Changed

- The privacy page no longer carries a date.

## [1.21.4] - 2026-12-24

### Changed

- Moving between a course's tabs is smooth: the mark slides to the tab chosen, the tabs glide
  instead of jumping when the card above them changes, and the page under them fades in.

## [1.21.3] - 2026-12-24

### Fixed

- Dark mode: the red of the erase and remove actions is lighter, so it can be read.

### Changed

- For the owner: the working rules match the template's, every push checks that the server
  builds, and the build and test tools are updated.

## [1.21.2] - 2026-12-23

### Changed

- A refresh shows the page at once, with no loading screen: what the device already has is drawn
  first, and the server is asked meanwhile. A refresh no longer downloads the course again when it
  did not change. The Questions tab draws its first questions sooner.
- When something does have to load, the shapes of the page show in their places instead of a line.
- A new version of the site shows the second time it is opened after a release.

## [1.21.1] - 2026-12-23

### Added

- The site counts its use in daily sums: how many devices came, which courses and tabs they opened,
  and whether a study plan or a simulation was used. Nothing says who: no identifier, no session, and
  a browser that asks not to be followed is not counted. The admin screen shows the last week and
  month. The privacy page says so.

### Changed

- A course opened straight from its link shows sooner on a slow connection: only the tab the link
  opens is downloaded first. The text no longer jumps when the typeface arrives.

## [1.21.0] - 2026-12-23

### Added

- When a screen of the site fails on a student's device, the server is told what failed: the error,
  the screen, the version and the kind of browser, with nothing about the student. The admin screen
  lists each error once, with how many devices met it. The privacy page says so.
- "My history" in Practice: every simulation you finish, with its grade, the grades over time and
  how each question went, and every study plan you leave behind. Kept until you delete it, and
  synced when signed in. It starts with this version.
- Signed in, a course you opened opens again with no connection, from a copy kept on the device. It
  is deleted on signing out, and once the course is no longer open to you.
- Once a week the site and its server are checked, and an issue is opened on GitHub when one does
  not answer; the next check that finds all well closes it.

### Fixed

- The settings' headings follow in order for screen readers. Every screen is now checked for
  accessibility by the browser test.

## [1.20.0] - 2026-12-23

### Changed

- The first visit is faster: the home page no longer waits for what only a course needs, and the
  courses are asked for while the site is still loading.

### Security

- Signing in brings back a one-time code in the address, never the key that keeps you signed in, and
  the code works only in the browser where the sign-in began.

## [1.19.1] - 2026-12-23

### Fixed

- On a phone, the choices under "Appearance" in the settings line up, each as wide as the sheet.
- "Solved X of Y" counts only the solved questions of the years and lecturer in view, as Y does.
- On a very narrow phone, the course's button no longer covers the share button.

## [1.19.0] - 2026-12-23

### Changed

- On a phone, the course's big card shows in Overview only. The other tabs start with the tabs and
  the filters, so their content begins much higher on the screen.
- The tabs stay in reach while scrolling, as a thin strip along the top.
- On a phone, the exams are a line for each year, with a cell for each exam showing how much of it
  is solved; over ten exams fit on the first screen instead of one or two.
- Practice opens on a short choice: the study plan, questions by topic, a short quiz or a
  simulation. Each one's settings open on a screen of their own; on a computer with no plan yet, the
  choice of topics is open at once.
- A button that cannot be pressed yet is grey and says what is missing.

### Fixed

- Pale texts read better: small counts, the numbers on the charts, chosen chips in dark mode.
- On a phone, "Filter" is as tall as "Sort", the points line up with the question's source, and a
  full stop after a long formula no longer falls on a line of its own.
- The rows of "What changed lately" line up with their heading.
- In Practice, the count of solved questions is out of all the course's questions, as the number
  beside it.
- In dark mode the checkboxes are dark, and the Google button matches the other buttons.

## [1.18.3] - 2026-12-20

### Changed

- In the settings, "My data" shows its download and erase as rows with icons, like "About".

### Fixed

- Signing out without a connection no longer loses the changes not yet sent: it stays signed
  in and says there is no connection.
- The downloaded data file is named by the device's date; after midnight in Israel it carried the day before.

## [1.18.2] - 2026-12-20

### Added

- The home page shows how far you are in each course you started: a bar of the questions done
  and the days to the exam of your study plan. Those courses come first, under "הקורסים שלי";
  signed in, it greets you by name.
- On a first visit, the home page says what the site does in three lines; a guest sees what
  signing in gives, beside the top.

### Changed

- The settings' choices are small segmented controls in rows, and "הנתונים שלי" is a short list
  of actions instead of large buttons.
- In "אודות", "הצגת המדריך שוב" and "כתבו לנו" are two rows with icons instead of links run
  together.
- For a guest, "התחברות" in the top bar is a round person icon beside the gear.
- The screen of a locked course is one card: the lock in a circle, the course, what is needed,
  the action and a quiet way back.

## [1.18.1] - 2026-12-20

### Changed

- The letter of a signed-in account opens a menu: the name, "הגדרות", "מסך ניהול" for the
  site's admin, and "התנתקות". The shield in the top bar is gone. The account code moved to the
  settings' own part, "החשבון".
- The settings are a window with a list of their parts beside the part chosen; on a phone, the
  list, and each part in its place with a way back.
- The admin screen's way back is a round arrow before its heading.
- On the admin screen, the full wording's choices read in order: "מלא", "למחוברים", "תקציר בלבד".

## [1.18.0] - 2026-12-19

### Changed

- A locked course shows a lock beside its arrow, with no word, and its card is as short as the
  course's name.
- A new admin screen: the counts in one narrow row, the courses and the reports as two
  separate sections, the reports' heading with how many wait, and a "חזרה" button; the shield
  in the top bar is hidden while you are on it. A course shows its grants only when it is open
  by invitation (or still holds some), and the full wording's choices read "מלא", "למחוברים",
  "תקציר בלבד".
- On the admin screen, who sees a course and who gets the full wording change only on "שמירה";
  "ביטול" undoes the choice.
- The locked course's page is short: the course, "נדרשת התחברות" or "נדרשת הרשאה", and one
  action ("התחברות עם Google", or the account code with "שליחה במייל").
- The privacy page: the profile picture's link is "not stored and not processed", and the
  security section adds that the service is free and given as is.

### Fixed

- The locked course's page no longer spreads its few lines down the whole screen.
- In "למחוק את ההתקדמות?", the buttons no longer touch the field above them.

## [1.17.0] - 2026-12-19

### Changed

- Every course is for signed-in students: a guest sees the list, each course with its lock,
  and signs in to open one. A course added later starts the same way.
- On a phone, "התחברות" is a round person icon, so the top bar fits beside the course
  switcher.
- The admin screen is reached from a shield icon in the top bar, shown to the admin only.
- In the settings, the account code is a quiet line under the name, with a copy icon.

### Fixed

- On a phone, the guest's top bar no longer rides over the course switcher.
- A new screen (the privacy page, a course, the admin screen) opens at its top, not where
  the last one was scrolled to.

## [1.16.0] - 2026-12-19

### Added

- Each course can be open to everyone, to signed-in students only, to invited students only,
  or to nobody, and show the full wording or the summaries only. A course you may not open is
  listed with a lock ("למחוברים" or "בהרשאה"); opening it asks you to sign in, or shows your
  account code to send for access.
- Your account code in the settings, with a copy button: it names your account when you ask
  for access to a course, and signs nobody in.
- An admin screen for the site's operator: the courses' access and grants, the reports of
  mistakes, and three counts (accounts, active accounts, reports waiting).

### Changed

- The footer is two short centred lines.
- A shorter privacy page, which also mentions the course grants kept with an account.
- Offline, only courses open to everyone are kept on the device.

### Fixed

- A first sign-in no longer loses what was practised as a guest in a course the account
  already had: answered questions and marks are joined, and the account's choices kept.

### Removed

- The daily issue of new reports: they are read in the admin screen only.

### Security

- A course that is not open to everyone is never sent to whoever may not see it, never kept
  by a shared cache or the offline copy, and its numbers are left out of the list.

## [1.15.0] - 2026-12-19

### Added

- Signing in with Google, optional: "התחברות" beside the settings. Signed in, the progress,
  marks, plans and simulations live in the account and follow the student to every device,
  also offline; a first sign-in brings along what was saved on the device. The first letter of
  the name stands in for the settings button, and the settings show the name and "התנתקות".
- A privacy policy ("פרטיות" in the footer): what is kept, why, where and for how long, and
  how to see, download and delete it.
- "הורדת הנתונים שלי" in the settings: a file of everything the site keeps of you, signed in
  or not.
- Signed in, "מחיקת החשבון וההתקדמות שלי" deletes the account itself, with its progress, from
  the server and the device, and signs out every device. "מחיקת ההתקדמות שלי" stays apart: it
  erases the progress, from the account on every device when signed in, and keeps the account.
- The report form and "כתבו לנו" ask, beside the send button, not to enter personal
  details.

### Changed

- "מחיקת כל הנתונים" in the settings is now "מחיקת ההתקדמות שלי": it erases the progress only,
  never the settings.
- Signed in, the course's progress in the settings no longer says it is kept in this browser
  only.
- The server deletes on its own, every ten minutes, what has had its time: reports after 90
  days, accounts unused for 24 months, expired sessions. Anything it keeps about a person
  (an account id, a session, an internet address in a rate limit) is hashed with a secret key.

- The courses now come from the server, where new exams and corrections are published without
  a new version of the site. While a course loads the page says "טוען…"; when the server cannot be reached, it says so and offers
  "לנסות שוב". Every course still opens offline, from the copy the device keeps.
- Reporting a mistake and "כתבו לנו" are always offered.

### Security

- Reports of mistakes now reach the owner as a private issue, no longer a public one.

## [1.14.5] - 2026-12-18

### Removed

- The exam page's "כל המבחן בנוסח מלא" / "כל המבחן בתקציר" button (added in 1.14.1): each question
  still turns between the full wording and the summary from its own ⋯ menu, and the wording
  setting decides where it starts.

### Fixed
- Linear Algebra 2, spring 2024 B and spring 2025 A and B: each question now carries its 13 points, as the papers state, so they count in the points per topic.
- Discrete Mathematics, summer 2021 sitting B: checked page by page against the paper and marked verified; question 2's summary now names $[0,1)$, as the paper does.

- Calculus 2, 2016 (B), question 4b: the condition is $a_1>a_2$ (it read $a_1<a_2$, which made the claim false); checked on a scan of the paper, where the sign is crossed by a pen stroke and a_1>a_2 is the one that makes the claim true.
- Calculus 2, 2017 (A): the paper itself came to hand, so the exam now has its full wording, its lecturer, and is marked verified. Question 8 is the statement "∫₀¹ ln(1+x²)dx = ln 2 + π/4 − 2" (true or false; it is false, the value has π/2).
- Discrete 2016 (winter, B), question 3: the relation is "b is divisible by 4a" (it read the
  other way round), which makes it a partial order as the question says; the exam is now marked
  verified.
- Discrete 2012 (winter, B): two typos in the wording, question 6 ("$g:B\to C$", it read a
  lowercase c) and question 13 ("המספר הקטן"); checked on the printed paper.
- Calculus 2, 2016 (A), question ג7: both sums run to $\infty$, as corrected on the exam day
  (the library scan still prints n).
- Calculus 2, 2026 (winter, A): question ב3 is about $\sum a_n^p$ (it read $a_n/n^p$) and ג5
  part ב about $\alpha\le-1$; the exam now has its full wording and is marked verified.
- Calculus 2, 2022 (winter, A): questions ג12 to ג14 as the paper has them (ג12 has four parts;
  ג13 is about Riemann's function, not radii of convergence); the exam is marked verified.

### Added
- Calculus 2: the winter 2026 second-sitting exam (01.03.26), from the original paper.

- A part cancelled on the exam day is shown struck through, as on the paper, with a small ⓘ that
  says so; it no longer counts in the topics, types or points. The first is Calculus 2, 2016 (A),
  question 5, part ג.
- Calculus 2, 2021 (B): questions ג11–ג13, which the library scan lacks, from a printed copy of the paper.
- Discrete 2021 (B): question 13 (remainders mod 7, two parts), from a printed copy of the paper's missing page.
- Linear Algebra 2, 2026 (winter, A): the full wording of all nine questions, from the printed
  paper.

## [1.14.4] - 2026-12-18

### Added

- Practice by choice: in Practice's "עוד דרכים לתרגל", any topics (chips with their question
  counts, "בחירת הכול" / "ניקוי") and which of their questions by the student's own marks (לא
  נפתרו, נפתרו, קשות, להמשך, several at once, each with its count). The button says how many
  questions that makes ("לתרגל · 28 שאלות") and opens them as one session; the choice is in the
  address, so Back and a reload keep it. Long topic lists fold to the first ten ("עוד N נושאים"). It replaces the single-topic picker.

### Changed

- A question's head is lighter: a question that recurs shows only its mark and the number of
  exams (the words appear on hover), so topics, type and recurrence fit one line; and
  "לנוסח המלא" / "לתקציר" moved from under the text into the question's ⋯ menu.

### Fixed

- Discrete 2016 (winter, B), question 3: the relation is "b is divisible by 4a" (it read the other way round), which makes it a partial order as the question says; the exam is now marked verified.
- In the settings, the theme and wording choices are one line each, with the choices below the
  name, instead of crowding two lines on a phone.

## [1.14.3] - 2026-12-18

### Added

- "הנתונים שלי" in the settings: "מחיקת כל הנתונים" erases everything the site saved on
  this device (progress, marks, plans, simulations, settings, in every course). It says what
  goes, Cancel is the default, and the red button works only after typing "מחיקה".

### Fixed

- A line of a paper's wording with a long formula showed a scroll bar of its own, up and down,
  on every such line; it now scrolls sideways only, and its bar shows only on hover.

## [1.14.2] - 2026-12-18

### Added

- A choice in the settings, "שאלות": every question opens in its full wording (the default) or as
  its summary. A card, or a whole exam, can still be turned by hand.
- The settings' theme choice has a third option, "לפי המכשיר", the default: it follows the
  device, and returns to it after choosing light or dark.

### Fixed

- On a wide screen, a filter in the exams list that dropped the open exam left it on the paper;
  the paper now moves to the first exam still listed.

## [1.14.1] - 2026-12-18

### Added

- On an exam's page, "כל המבחן בנוסח מלא" shows every question in the paper's own wording at
  once, and "כל המבחן בתקציר" turns it back. Printing is always in full wording, whatever is
  on the screen.

### Changed

- The theme follows the device, as on every site: a dark device gets the dark look until you
  choose light or dark in the settings; your choice is saved and then wins.

### Fixed

- A long formula of a paper's wording (a set of sixteen strings) was cut off on a phone; it
  now scrolls sideways inside its own line.
- The points of a part of your own exam could not be erased to type a new number; they can,
  with a minus and a plus like the other numbers, and the field is lined up with them and
  softly tinted to show it can be typed in.

## [1.14.0] - 2026-12-18

### Added

- In every course, the lecturer's name on "איך נראה המבחן" opens "מי מלמד אתכם?". Choose your
  lecturer and the card and the simulation follow their exam; until you choose, it is the
  latest exam's lecturer's, as before. Linear Algebra 2 and Discrete Mathematics now list
  their lecturers' formats since 2024, as Calculus 2 does, where at least two exams keep the
  format; otherwise the course's usual format, "המבנה הרגיל", is the default. The choice is forgotten when a newer
  exam reaches the site.
- A lecturer who is not listed: "המרצה שלי לא ברשימה" builds your exam. Simply, one part of
  questions, how many to answer and the points; or exactly, in parts, each with its own
  points (they may add up to more than 100), and, if you open it, its chapters, question types,
  answer format, and topics. Whether material is allowed is one more row, folded
  until opened. The card and the simulation follow it.
- "כתבו לנו" in the settings: a few words to us about the course, a lecturer missing or a
  format that changed.
- The full wording of the paper: a question copied from its exam shows "לנוסח המלא" under
  its summary, and the simulation sets it as the paper did. Every course has it: 1,402 of the
  1,462 questions; the rest wait for a paper the library lacks or a missing page (issue #15).
- The drawings of the papers, redrawn: Discrete Mathematics' cube, board, decision diagrams,
  lattice and graph, and Calculus 2's graph of $g_n$ (2020 winter א, question 3, whose
  drawing was missing), sharp on a phone and in dark mode.
- Calculus 2 (80132): every part of a question (351 parts) has its own type and topic, as in
  the other courses, so a question whose parts ask different things is found and counted under
  each.

### Changed

- The list of the other lecturers' formats under the Calculus 2 exam card is gone: the choice
  of lecturer replaces it. The simulation's line now says "במבנה של המבחן", without "האחרון".
- In every course a question with parts is tagged only on its parts: its card names every type
  its parts ask (it named one, which could contradict them), a simulation's part of proofs
  takes a question one of whose parts is a proof, and a question is out of the syllabus only
  when all its topics are. Where one is needed, the question's topic and chapter are its first
  part's: the colour of 32 questions changed.
- The four question types mean the same in every course (DESIGN.md), and questions tagged
  against it were corrected: two Calculus 2 parts whose answer is read off a given function
  are "חישוב", Discrete Mathematics' two isomorphism questions are both "הוכח או הפרך", and
  two more types and the topic of three parts were made the same as their like. Two topics with one or
  two questions joined a near one: "אי-שוויון המשולש" is part of "נורמה, פיתגורס ואי-שוויון
  המשולש" (Linear Algebra 2), "פונקציות הפיכות" of "חח"ע, על והפיכות" (Discrete
  Mathematics); saved addresses and progress follow.
- A question whose parts are about different topics names each topic's parts beside it in
  its head ("א, ב"), instead of a line between its parts. Filtered by a topic or a type, the
  parts that are not of it step back, so the part the filter found stands out.
- Closed questions are of two kinds: "אמריקאית", one right answer of a few, and "רב-ברירה",
  judge every statement, any number true. Each carries its own tag and is its own choice under
  "צורת שאלה", which has a small ⓘ that tells them apart. Calculus 2 has 32 American questions
  (2006–2012) and 125 multiple choice; Discrete Mathematics 88 and 33. A saved address that
  filtered the closed questions shows both.

- Calculus 2 (80132): the recurring questions checked again against all 43 exams. The 14 families
  gained the questions found in the newly added exams, and 22 new families were added (Leibniz's
  test, Mertens, the fundamental theorem, Newton-Leibniz, Riemann sums as limits, Taylor's
  theorem and estimates, term-by-term differentiation and more): 36 families, up from 14. Three
  questions that ask something else were taken out of their families, and five older notes were
  corrected (the partial limits of a rearrangement form an interval, the conditions for
  $\int x^\alpha\sin(x^\beta)$ at each end and for cosine, what follows from a convergent improper
  integral, and $\sum f(1/n)$ needs two derivatives).

### Fixed

- Discrete Mathematics (80181): the summary of 2008 winter ג question 4 said the strings'
  sum is even; the paper asks for an odd one.
- In a simulation, changing how many questions a chapter gives dropped what the part asks of
  them: Calculus 2's proof part could be given any question, and its multiple-choice part an
  open one.
- An implication arrow (⟹) between Hebrew words and a formula pointed backwards, from the
  conclusion to the premise, in Calculus 2 and Linear Algebra 2 (about 350 places); it now
  points the way the line reads.
- Calculus 2 (80132): every exam read again against its paper. One formula was wrong (31.01.19,
  question 3: $n^{1/5}$, not $n^{1/2}$), and one condition (02.07.15: $[a,b)$, not $(a,b)$). The
  type of 5 questions was corrected by the types' meaning in DESIGN.md, and 6 questions about
  $\sum a_nb_n$ taken term by term (Dirichlet, Abel) moved from the product of series to basic
  series. Two 2017 questions with no paper to check are marked so; the 2013 exams no longer
  show a duration their papers do not give.

## [1.13.0] - 2026-12-17

### Added

- Calculus 2 (80132): every exam in the HUJI library, 40 papers from 2006 to 2025, read page by
  page and marked checked: 43 exams and 407 questions, up from 17 and 198 (seven questions,
  whose pages are lost, show only their place).
- Calculus 2 (80132): "what the exam looks like" follows the latest exam's lecturer (Prof.
  Last's three parts, the spring exams' five open questions, Prof. Mangoubi's and Yonatan
  Breuer's formats), with a line for each other lecturer's format. A new lecturer or format is
  one entry in the course's data.

### Changed

- Calculus 2 (80132): the chapters are the four units of the syllabus (Calculus 1 topics,
  series, the integral, sequences and series of functions) instead of the parts of Prof.
  Last's paper, and a question's chapter follows from its topics.
- Calculus 2 (80132): four question types as in the other courses ("proof from the course",
  "proof", "computation", "prove or refute"), with "רב-ברירה" on the 157 questions answered by
  choosing; every question tagged again. New topics: derivatives, uniform continuity, Riemann
  sums and techniques of integration; curves, areas and Fourier, no longer taught, are folded
  away.
- Calculus 2 (80132): exam codes follow the scheme of the other courses, and question numbers
  follow the paper. Saved marks, plans and shared links move to the new names by themselves.
- A simulation keeps each part to the kind of questions the paper asks there: in Prof. Last's
  format, a proof from the course in part א and multiple choice in part ג.

### Fixed

- A new simulation no longer repeats a question from an earlier one while its chapter has
  unused questions.
- Calculus 2 (80132): exams filed under the wrong moed (2006, 2013, 2021, 2023) and questions
  under the wrong part (2019 moed ב) are in their right place.

## [1.12.0] - 2026-12-13

### Added

- Algebra 2 (80135): the two spring 2025 exams (13.07.25 and 10.08.25), nine questions each.
- Algebra 2 (80135): two new traps, "A is similar to its transpose" and "diagonalizable and
  ker ∩ Im", and the traps' question lists checked again: questions that did not fit removed,
  missed ones added.
- Algebra 2 (80135): a third new trap, "$(v,fv,\ldots,f^{h-1}v)$ is independent", with the six
  exams that asked it.
- Discrete Mathematics (80181): three new traps on the pigeonhole principle: equal sums and
  differences, points in a grid, and remainders ($11\ldots1$, $5^n-1$ divisible by $m$).
- A multiple-choice question carries a "רב-ברירה" tag, and the Questions tab filters by answer
  format (open or multiple choice) in courses that have both.

### Changed

- Algebra 2 (80135): four question types with written rules: "proof from the course" (a
  theorem proved in the course), "proof", "computation" (a concrete object, even when it asks
  "is it…") and "prove or refute". True/false questions joined "prove or refute", and
  "applying a definition" joined "proof from the course". Every question was tagged again by
  these rules and by "the main topic is what the grader checks".
- Algebra 2 (80135): two new topics, commuting operators and projection and reflection
  ($f^2=f$, $f^2=I$); small topics merged into their neighbours (generalized eigenspaces into
  primary decomposition, multiplicities into diagonalizability, Riesz into the adjoint, unitary
  diagonalization into the complex spectral theorem, and others), and empty ones removed. A
  question's chapter now follows from its topics, so the two can no longer disagree.
- Algebra 2 (80135): exam codes follow one scheme (year, winter or spring, moed). Saved marks,
  plans and shared links that use the old codes, topics or types move to the new ones by
  themselves. The 2024 exam listed as moed ג is moed ב, as its paper says.
- Discrete Mathematics (80181): four chapters, as in the 2025/26 syllabus (foundations;
  counting; pigeonhole, induction and recursion; graph theory). A question's chapter now
  follows from its topics. Growth rates left the syllabus and are marked so.
- Discrete Mathematics (80181): the same four question types as Algebra 2, with written rules;
  true/false and multiple choice are no longer types: multiple choice is the answer format,
  and the type says what is asked. Every question was tagged again by these rules.
- Discrete Mathematics (80181): small topics merged into their neighbours (set identities into
  sets, countable sets and the diagonal into cardinality, Fibonacci and Hanoi into recursion,
  reflection into lattice paths, Euler's formula into planar graphs, Hall into matchings), and
  "the fourth problem" (identical objects into distinct cells) applied by one rule.
- Discrete Mathematics (80181): exam codes follow the scheme (year, winter or spring, moed).
  Saved marks, plans and shared links that use the old codes, topics or types move to the new
  ones by themselves.

### Fixed

- Algebra 2 (80135): every exam from 2006 to 2025 checked page by page against the library's
  papers. Wrong questions replaced with the printed ones (2015 moed A questions 7 and 8, 2024
  winter moed A question 5, 2022 winter questions 6 and 9, among others), matrices, vectors and
  conditions corrected, made-up points on sub-questions removed, and topics, chapters and
  question types fixed where they did not match what the question asks. A question whose parts
  belong to different chapters now counts in each.
- Discrete mathematics (80181): all 48 exams checked page by page against the library's
  papers. Questions that said something other than the printed one were corrected: reversed
  claims (2016 moed B question 13, 2019 summer moed A question 1), conditions dropped or copied
  from another exam (2017 moed A question 7, 2020 moed A question 8, 2022 and 2023 summer
  questions), wrong stored answers recomputed (2015 moed B question 7, 2016 moed A question 4,
  2019 moed A question 7, among others), and "prove or refute" and multiple-choice questions
  given their right type. Winter exams that were marked as spring now say winter.
- Discrete mathematics (80181): a second check of every exam, question by question, found
  more that the first missed: dropped conditions (2014 moed B question 2, 2019 summer moed B
  question 11, 2011 questions 19 and 20, "balls of one colour are identical" in 2024 summer moed
  A question 6), drawn graphs now written out (2013 moed A question 15, 2023 summer moed B
  question 8), printed hints restored, and method hints the papers never gave removed (one of
  them gave the answer away).
- Exams tab on a narrow phone: the sort button no longer runs off the edge of the list, and
  the "all exams / previous / next" buttons above an open exam no longer break onto two lines.
- Questions filter on a phone: a swipe that starts near the "show questions" button no longer
  scrolls the whole sheet up, leaving the button in the middle of the screen; only the list
  scrolls, and the button stays at the bottom.

## [1.11.0] - 2026-12-13

### Added

- A topic can take several days: when the plan has days to spare its first topics get two,
  and "עוד יום לנושא" in the topic's ⋯ gives one more (up to 4). Each day goes on from where
  the last one stopped, and the row says "יום 1 מתוך 2".

### Changed

- "על מה המבחן?" in the plan's settings: "רק חלק מהנושאים" lets you pick any topics, by chapter
  or one by one, instead of "up to a topic". A plan already saved keeps its topics.
- A plan for part of the course keeps no exam aside for a simulation, and a plan for the whole
  course afterwards keeps them again, unless you chose the kept exams yourself.
- Practice takes the full width like the other tabs: on a wide screen the plan and "עוד דרכים
  לתרגל" stand side by side, and today's questions use the whole line.
- The exams kept for a simulation are left out of the lists by default, and "מוסתרות" comes
  first among the choices; "מכוסים" and "גלויים" are a choice in the settings. A count in the
  overview or Insights still opens all its questions, the kept ones covered.
- The exam's date is picked in a calendar in the site's own look, the day in words ("יום
  ראשון, 20 בדצמבר 2026"), with how many days are left beside it.
- A course's tab is titled with its short name ("אינפי 2 · Pastpaper").
- The last two filters in Questions look like the others: "מבחני סימולציה" and "נושאים שלא
  בחומר" are chips, the default marked with a dot, in place of a long label and a checkbox.
- Reporting a mistake: a few words can be sent without choosing what is wrong, and the box no
  longer says "(לא חובה)".
- On a covered exam the printer button stays, faded, and says it waits for the questions to
  be shown, instead of leaving an empty space beside the eye.
- In the overview, each piece of the chapters' bar opens its chapter's questions, as its row
  does, and pointing at either lights the other.
- "בניית התוכנית" comes last, after the plan's settings, instead of beside the date.
- The number of review days before the exam is yours to set, from none to 4, under the
  calendar.
- A plan built from 18:00 starts tomorrow, unless you choose "היום" under the date.
- In the plan's settings each chapter's row has its own "כל הפרק" chip, which takes the whole
  chapter whether it is open or folded.
- Today's questions: a step for each question under the head goes straight to it, the end
  goes back to the last question, and a topic's last question offers "עוד שאלה בנושא".
- How many questions a topic gives follows the time to the exam: about 8 a day, 2 to 6 a
  topic, instead of always 3.
- "סיימתי" at the end of the day is a quiet chip, and every change to the plan (a topic moved,
  taken out, marked finished, added) can be taken back with "לבטל".

### Fixed

- A topic marked known, then left out of the exam's part, no longer comes back as a review
  question.
- On a phone the study plan's card and the "נושא לבחירה" row no longer run past the screen's
  edge when a topic's name is long.
- In the whole plan, a day's date no longer runs into a topic written in Latin letters.

## [1.10.0] - 2026-12-12

### Added

- Reporting a mistake in a question, from its ⋯ menu: what is wrong and a few words, sent to
  the site's new server and collected for the owner once a day. It appears once the server is
  set up.

### Changed

- On an exam, previous and next are two labelled buttons above the title ("מבחן קודם",
  "מבחן הבא") instead of a bare arrow beside it; on a phone they share a row with "כל המבחנים".
- Practice's home is one tidy list of the other ways to practise (a topic, a quiz, the hard
  questions, a simulation), each with a line on what it is and its way in.
- The study plan has a "ניהול" menu: change the exam's date, fit the plan, the exams kept for a
  simulation, and delete the plan, with "לבטל" for a few seconds to bring it back.
- The settings slide in from the side, or rise from the bottom of a phone, instead of
  appearing at once.
- Dates, counts and other secondary text are a shade darker, to read well in sunlight and on
  a dim screen (they now meet the accessibility standard for small text), as is the
  "לסימולציה" tag.

### Fixed

- Showing a covered exam no longer moves the buttons beside its title: printing has its place
  kept while the questions are covered.
- A browser that refuses storage (cookies blocked) no longer shows a blank page, and one that
  refuses to save (a private window, full storage) no longer breaks the page when a year or
  the theme is chosen: what was chosen stays until the page is closed.
- With the site open in two tabs, a mark made in one is no longer erased when the other marks:
  progress, marks, the plan, the simulation, the years and the theme follow each other between
  tabs.
- A page left open overnight moves the study plan to the new day by itself, at midnight or when
  the student comes back to it, instead of showing yesterday's topics.
- Closing a dialog gives the keyboard's focus back to the button that opened it, and while it
  is open, Tab stays inside it.
- Searching the questions finds the text of their subparts too, and the words of a search in
  any order, not only as one exact phrase.
- On the exam day itself the study plan shows the review and "המבחן היום", instead of saying
  the exam is over; moving the exam's day on that day keeps the plan.
- On a small phone the bar of question formats in Insights no longer cuts a number to a
  wrong one ("11%" read "1%"): a number shows whole, or not at all.
- In the dark theme, links and small actions in the course's colour are lightened so they
  read: in Linear Algebra 2 they were navy on a dark card, almost invisible.
- On a phone, Back closes the questions' filter sheet and keeps what was chosen in it,
  instead of leaving the site.
- Exam dates: Calculus 2 and Linear Algebra 2 no longer show a bare year or "00.00.06" as a
  date. An undated second session no longer counts as older than the dated first
  session of its year.
- For screen readers and voice control, a course page has its main region, the exam list its
  heading, and buttons are named by the text they show.
- Searching the exams works the same way, and finds an exam by the Hebrew names of its topics,
  including each question's main topic.

## [1.9.1] - 2026-12-11

### Security

- What the site saves on the device is kept under its own name (`pastpaper:`), so another
  site of the same address can no longer overwrite it by chance. What was saved before moves
  over by itself: no progress is lost.

## [1.9.0] - 2026-12-11

### Added

- A quiz ("בוחן") in one tap: a card on the Practice home with a topic chosen already and a
  start, four questions, untimed. The hard questions' card and the end of a topic's ladder
  ("בוחן על הנושא") start one at once. "להתאים את הבוחן" picks several topics by chapter, only
  the questions marked hard, how many, and a time, summed up in a line above the start.
- Printing an exam or a running simulation: a printer button prints it alone as a clean
  paper, with the course's name, the questions, their points and the formulas, in the light
  theme.

### Changed

- A question solved in a simulation is no longer marked hard.
- The lists to pick a topic from show the site's own arrow.
- The simulation's way back says "לתרגול", where it goes, and the composed exam is called
  "מבחן מלא".

## [1.8.1] - 2026-12-11

### Fixed

- A practice left by Back (after a filter tapped by mistake, say) or by another tab opens again
  on the question it was at, rather than on the first.
- On a phone, the lecturer's menu no longer runs off the side of the screen.

### Changed

- The settings alone keep how the exams for a simulation are shown; the filter beside the
  questions now adjusts it for that view only (Back or "ניקוי" undo it), marks the settings'
  choice, and no longer changes the settings.
- The Practice tab's icon is a dumbbell.
- Picking the exams for a simulation by hand is a row per year with its sessions as chips, the
  newest four years first, instead of a long list that filled a phone's screen.
- The header's years and lecturer are left out of Practice, which uses every exam whatever
  they say, so they can no longer be tapped there by mistake.

## [1.8.0] - 2026-12-11

### Added

- A Practice tab ("תרגול"), after Overview: the study plan, any topic of the student's choice
  as a short ladder of questions, the questions marked hard, and the simulation.

### Changed

- The study plan moved from Overview to the top of Practice, and Overview is about the course
  alone. Where to start, the header's next topic and the questions marked hard open in Practice
  too; the marked-hard ones have a card there while there are any.
- The plan's topics, today's questions and the simulation open in Practice rather than in
  Questions and Exams; old links still open them. The simulation button left the exams list.
- Every practice (a topic, today's questions, the review question, the questions marked hard)
  is now one question at a time with back and next, the same head with how far along, and the
  same end: how the questions stand by the marks, and what is next (finish the topic, the next
  topic, one more question).
- The heat map is now the last card of Insights rather than a tab of its own, so the course has
  five tabs; its old links open Insights.
- A question kept for a simulation is shown and covered again by one eye beside its ⋯ (an
  exam's, in its head), or by a tap on its blurred text; the line saying it is kept, which
  repeated its tag, is gone.

## [1.7.2] - 2026-12-11

### Added

- The questions of the exams kept for a simulation can be seen openly: "גלויים" in the
  settings (beside "מכוסים" and "מוסתרים") keeps only their tag. The
  same choice is in the Questions filters: "מטושטשות", "גלויות" or "מוסתרות".
- A simulation can be cancelled, during the exam or the check, without marking any question,
  and the check has "חזרה למבחן" for a "סיימתי" pressed too soon.

### Fixed

- "מה השתנה לאחרונה" on a phone: each topic's name and numbers line up at the start, the rare
  topics come after the falling ones, and a topic listed as rising or falling is not listed
  again as rare.

## [1.7.1] - 2026-12-10

### Added

- "על מה המבחן?" in the study plan's settings: the whole course, or up to a topic, as for a
  midterm; the plan then gives only the topics up to it. A simulation can follow it too ("עד
  …" before starting); by default it covers the whole course.
- A question or exam kept for a simulation that was shown can be covered again: "להסתיר שוב".

### Changed

- A day of the study plan's last review can be freed in the calendar too, with a tap of its
  own.
- The main buttons take the course's colour, like the rest of its page, and the study plan's
  date field has a visible label.
- The settings' exams for a simulation: how many of the newest in one row, with "בחירה" to
  pick them by hand (each with its date), and a clear choice between covered and hidden in
  the lists. The settings' title and close button stay in view while it scrolls.

## [1.7.0] - 2026-12-10

### Added

- A short guide on a first visit: four steps that light up the tabs, the filters, the study
  plan and the marks of a question. It shows once; the settings show it again.
- Exams kept for a simulation, to sit at the end like the real one: the 2 newest by default,
  changeable in the settings (none, 1, 2, 3, or any exams you pick). The study plan never uses
  them. They stay listed, tagged "לסימולציה", with their questions covered until you show
  them; the settings can leave them out of the lists altogether.
- "סיימתי את הנושא" under a topic's questions in the study plan: only you decide a topic is
  finished, and the plan shows it checked. From the middle of the plan, each day also brings
  one review question from a topic you finished.
- More when you want it in the study plan: "עוד שאלה בנושא" under a topic's questions adds its
  next question, and is remembered; "עוד נושא להיום" and "בחירת נושא" add a topic to today.
- "להתחיל את היום" in the study plan walks through the day's questions one at a time, with
  back and next, the topic's finish mark at its last question, and the day's topics to mark at
  the end. It picks up where you stopped today.
- A question you marked hard comes back in the study plan: the next day, then after 3, 7 and 14
  days, at most 3 a day, as a row of today's list tagged "קשה" and in the walk. Taking the
  mark off stops it.
- Edit the study plan from a ⋯ beside each topic: move it to tomorrow, to today or to any day,
  or take it out of the plan. "כל התוכנית" lists every day's topics to edit, and the topics
  taken out, to bring back.
- "להתאים את התוכנית", folded under the study plan's date: a calendar to the exam where a tap
  frees a day and a weekday's name frees it every week, with the days of study left; the
  goal, "ציון 100" by default or "לעבור את המבחן", which leaves out the least asked 30% of the
  topics and says what that would have left on past exams; and the topics you already know,
  by chapter, which leave the plan marked finished.
- A simulation: a whole exam in real time, from "סימולציה" in Exams or the study plan's last
  days. By default it is composed from past exams to the shape of the newest one, from the
  topics most likely to be asked and questions not solved yet, and the shape and the time can
  be changed before starting; a reserved exam can be sat as it was set instead. During it only
  the questions and their points show, and the clock runs on while the page is closed. At the
  end you say how each question went, and see an estimated grade and the topics to go back to;
  closing it marks the questions solved, and the rest hard so the plan brings them back.

### Changed

- The study plan's last days offer a simulation in place of one full past exam.
- A topic of the study plan opens up to three of its questions in order, in place of all those
  not solved yet: the one that keeps coming back, the newest, and one asked another way.
- The study plan no longer marks a topic done after three solved questions, and no longer
  counts topics done. It moves on by days: a topic given on a day you opened the plan is not
  given again, and the topics of a day you did not open it are spread over the days left.
- The study plan and "where to start" put first the topics the recent exams ask, an exam three
  years older counting half as much. Checked against every past exam, this order would have
  covered a little more of the next exam than counting every year alike.

### Fixed

- A study plan made late, with more than 20 topics in a day, moved some of today's topics to
  later days after a reload. It keeps them all now.

### Removed

- "Hide the latest year" in Exams and Questions: the exams kept for a simulation take its
  place, managed in the settings. Old links that hid the latest year show it.

## [1.6.0] - 2026-12-07

### Added

- A study plan on top of Overview: give the exam's date and every topic is spread over the days
  left, the most asked first, with the last two days for review. Today's topics open their
  unsolved questions, and the header counts down the days.

## [1.5.0] - 2026-12-06

### Changed

- The years are chosen with two plain menus, "from" and "until", instead of a grid of years.
- A settings button in the top bar opens the theme, your progress and what the site is. Erasing
  progress moved there from the header, and "solved" and the hard and later marks are erased
  separately, each with a clear name.
- Each question in the questions list is a card of its own, edged in its chapter's colour, so
  questions read apart.
- Switching between light and dark fades softly, and the whole page changes together.
- Linear Algebra 2 compares recent exams from 2021 on, so what changed shows in the usual
  years.

### Fixed

- When the years chosen are too few to compare recent exams with earlier ones, Insights says
  so and offers every year, instead of the card silently missing.
- Items numbered (i), (ii), … in a question are shown once, not in the text and again below it.
- Answers written at the end of 52 discrete-maths questions are no longer shown, so practice
  is not spoiled; they are kept with the course data.
- Leftover markings in some questions are gone: a "[MC]" tag in 20 discrete-maths questions, stray LaTeX
  in two calculus questions, and notes for the data in three.
- Choosing a filter on a computer no longer moves the filters under the pointer.
- The course button no longer changes colour after the rest of the page when the theme switches.

## [1.4.0] - 2026-12-05

### Changed

- A question whose parts are about different topics names them all at its head, and each
  part names its own, so it is clear which part is about what.
- A question shows the other topics it touches, quieter, after its own: filtered by one of
  them, it is clear why the question is there.
- The order, the lecturer and the exam filters open a menu in the site's look, worked by keyboard too,
  instead of the browser's drop-down.

## [1.3.0] - 2026-12-05

### Added

- In Insights, "how much to learn" shows how much any number of topics covers as the pointer
  moves along the curve, and a click (or the marked 10 and 20) opens those topics' questions.
- In "how questions are asked", a type under the pointer lights up in both periods, and a click
  opens its questions from those years.

### Changed

- An exam has a previous and a next one, as arrows beside its title and as cards at its end
  that name them. Next is always the newer exam, however the list is sorted.
- The university is named on the home page above its courses, not in each course's header.
- On a phone the course's header is shorter: its numbers are one line, and the two filters
  share a line, and "where to start" opens Overview instead of the header.
- The exam list names each exam by its session and date; the lecturers are in the exam's head.
- An exam checked against its source shows a small tick by its title.
- "What the exam looks like" is a card at the top of Overview, each chapter with its points,
  what it asks and its warning, instead of a banner under the header on every tab.
- The year range opens a grid of the course's years: pick a first year, and a last one if you
  like, or one of the quick ranges.
- The course switcher lists every course, keeps the tab you are on, and closes when you tap
  elsewhere or press Escape.
- The Exams tab's order is its own control above the list, apart from the filters.
- An exam's head shows a chip per chapter with its points, and a dot per question once you mark
  one, instead of a coloured bar.
- Long filter lists (topics, years, lecturers) start short and fold back with "הצגת פחות".
- The tab's title starts with the course's name.
- A question shows each part once: the parts written in its text and its subparts are one list,
  subparts indented under their part, a part of another topic named beside it.
- The heat map puts the newest years next to the names on a wide screen too, so they show
  without scrolling, and shortens long chapter names.
- In the Questions filters a chapter's name is a quiet heading, picked whole by a "כל הפרק"
  box, and a choice no longer makes other values vanish: they stay in place, dimmed when they
  would show nothing.
- Links and rows light up softly under the pointer instead of being underlined.

### Fixed

- The lecturer list at the top no longer offers lecturers with no exam in the chosen years.
- The "all exams" link was hard to read in the dark theme.
- A folded chapter in the heat map pointed its arrow away from its name.
- The year range showed its first or last year twice.
- A hovered cell of the heat map was hard to see when the cell was dark.
- An exam whose source names no lecturer no longer says "לא ידוע".
- The top bar's buttons sat off-centre in their frame.
- English notes from the data ("EXCLUDED") no longer show in Linear Algebra 2's questions,
  and seven of its questions no longer list their parts twice.
- A Discrete Mathematics topic name showed raw formula code.

## [1.2.0] - 2026-12-05

### Added

- A link card for each course: a course shared in WhatsApp or Telegram shows its name, its
  number and how many questions it holds. A share button in the course's top bar shares it.
- Where to start: before you mark anything, the course header offers its three most asked
  topics, each opening its questions. Once you mark questions, the header shows what you solved,
  takes you back to the questions you marked hard or for later, and names the next topic.
- An "i" on the cards of Overview, the heat map and Insights explains, in a line, how to read
  them.

### Changed

- A new name, mark and tagline: Pastpaper, "המקום המושלם להתכונן למבחן", and three past
  papers fanned out in the course colours. The tab shows the mark on a clear background; the
  home-screen icon and the link card show it on a paper tile.
- Marks are always there, with no study-mode switch: each question has a small ⋯ menu for done
  ("פתרתי"), hard and later. Progress, the marks filter and the study standing appear once you
  mark something.
- A new look for the course page: a top bar with the course switcher and a sun or moon for the
  theme; a course header with its numbers and the year and lecturer filters; the latest exam's
  format as one bar of points per chapter. Rounded cards, and one set of drawn icons in place of
  emoji.
- The tabs are in the order you study: overview, exams, questions, heat map, insights. "חיפוש"
  is now "שאלות"; old links with `tab=search` still open it.
- A calmer night mode: a deeper page, lifted cards, and the course colour as a soft tint rather
  than a bright fill.
- Insights, rebuilt calmer, one idea per card: what matters most (exams and points per exam),
  the questions that keep coming back, how questions are asked now against before, how much of
  the exam the top topics cover, and what rose or fell lately, with the rare topics. Once you
  mark questions, how many of the top topics you practised and what is next.
- Exams: a list beside the open exam, shown as the paper it was, with its parts, what each
  chapter was worth, subparts and their topics. Three marks on each question (done, hard,
  later) and your progress per exam. On a phone, the list opens each exam as a
  page of its own.
- Overview: the topics ranked with their place, their chapter's colour and in how many exams
  they appear; the chapters as one bar of shares; the question types as filled rows.
- Home page: the course you last opened is one step away, and each course is a card in its
  colour; in night mode, a plain card with a stripe of its colour on top.
- Heat map: one column per year, chapters that open to their topics, a year that opens into
  its sessions, and a small "rising" or "falling" by the topics that moved lately. A cell opens
  its questions. On a phone the names stay and the years scroll, the newest first.
- Questions: filters beside the results, each value with how many questions it would show, and
  several values of a filter at once (two topics, two types). Years and lecturer can be narrowed
  here for a quick look, inside the range chosen at the top of the page. Each question links to
  its exam. On a phone the filters open in a sheet from the bottom.

### Fixed

- Year spans read the right way round in Hebrew lines ("2006–2025", not "2025–2006").
- What rose and fell is counted again from the year each course took its present form (infi2
  from 2021), not from the last three years alone, so infi2, with one exam in those years,
  shows its trends again.
- Adding a course with `npm run scaffold:course` works again: the course it wrote failed the
  checks (its recurring questions had no id). A spec may now keep the course off the home page
  (`"hidden": true`) while its exams are entered.

### Removed

- The chart of topics per year under the heat map; the trends are in Insights and, small, in
  the heat map.

## [1.1.0] - 2026-12-04

### Changed

- A new mark: the three bars in the chapter colours on paper, standing on a black baseline. It is
  the tab's icon, the home-screen icon and the link card's mark; the old one turned muddy on black.

### Added

- Questions that keep coming back: Insights lists the questions asked again and again across
  the years, with the method, and opens all their versions at once. Each such question in
  Search and Exams says in how many exams it appeared. Each family shows its count and a strip of
  the years it appeared in.

## [1.0.0] - 2026-12-04

### Added

- A link card for chats (WhatsApp, Telegram) and home-screen icons, from the brand's name,
  tagline and mark.
- The version in the footer now comes from the release itself.
- The site works offline once it has been opened, and the browser can install it as an app.
  Every course is included; about 1.5 MB is kept on the device.

### Changed

- The fonts are served from the site itself instead of Google Fonts: faster, and no request
  leaves the site.
- Tabs are announced as tabs to screen readers, and each page has a real main heading.
- Bars, rows, topic labels, chips and heat-map cells that open something are real buttons:
  they can be reached and pressed with the keyboard, and show where the focus is.
- Colours of the study labels, the reset button and the question-type chips follow the light
  and dark themes.
- On a phone the header is more compact and the exam-format banner starts folded, so the tabs
  are on the first screen. The banner can be folded on any screen.
- Only the Hebrew and Latin parts of the fonts are loaded: a smaller offline copy.

### Fixed

- Opening another course straight from the address bar no longer shows the previous course's
  progress and year range.

### Security

- A Content Security Policy: the page loads only its own files, and only KaTeX may write HTML,
  through a Trusted Types policy of its own.
- Everything saved on the device (progress, labels, the year range) is checked when read back;
  a corrupted value falls back to the default instead of breaking the page.

## [0.6.1] - 2026-08-21

### Added

- Discrete Mathematics: the exam bank is complete with the 2020–2025 sessions (49 exams).

## [0.6.0] - 2026-06-27

### Added

- A new course: Discrete Mathematics.
- A year range and a lecturer at the top of a course, applied to every tab and remembered
  on the device.

## [0.5.0] - 2026-06-24

### Added

- Sorting of exams and search results, and "show more" in place of one long list.
- Filters by semester and by whether a topic is still in the syllabus.
- A part of the exam shown on each of its questions.
- A friendly error screen when something breaks, instead of a blank page.

### Changed

- Resetting the progress asks for confirmation first.
- Algebra 2: more exams (48).

## [0.4.0] - 2026-05-04

### Added

- Study mode: mark a question as done, hard or for later; the progress is saved on the device.
- A dark theme.
- A lecturer filter on the exams and search tabs.
- A layout for phones.
- Algebra 2: question types and more exams.

## [0.3.0] - 2026-04-26

### Added

- Several courses: a course picker, and Algebra 2 next to Calculus 2.

### Changed

- Addresses of the form `#/course/<id>` replace the single course's: old links no longer work.

## [0.2.0] - 2026-04-26

### Added

- Formulas are typeset (KaTeX).
- Topics that left the syllabus are marked and can be left out.
- Insights: topics that are overdue, recurring traps, and a click on a topic opens its search.

## [0.1.0] - 2026-04-24

The first published version: Calculus 2 with 17 exams, in five tabs (overview, heat map, exams,
search, insights).
