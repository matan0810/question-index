-- Who may open each course and how much of its wording they get (issue #26), set from the
-- admin screen and kept apart from what a publish writes, so a publish never changes them.
-- A course published for the first time is private (`invited`); the courses already on the
-- site stay open to everyone. Append-only: a change is a new file.

ALTER TABLE courses ADD COLUMN access TEXT NOT NULL DEFAULT 'invited'
  CHECK (access IN ('public', 'signed-in', 'invited', 'closed'));
ALTER TABLE courses ADD COLUMN wording TEXT NOT NULL DEFAULT 'full'
  CHECK (wording IN ('full', 'summary', 'signed-in'));
UPDATE courses SET access = 'public';

-- The course without the papers' own wording, published beside the whole one under the
-- version `<version>-summary`; null until the first publish that writes it.
ALTER TABLE courses ADD COLUMN summary_pieces INTEGER;
ALTER TABLE courses ADD COLUMN summary_hash TEXT;

-- The accounts the owner let into a private course, by the account code they sent.
CREATE TABLE course_grants (
  user TEXT NOT NULL REFERENCES users (id) ON DELETE CASCADE,
  course TEXT NOT NULL,
  created_at INTEGER NOT NULL,
  PRIMARY KEY (user, course)
) WITHOUT ROWID;
CREATE INDEX course_grants_course ON course_grants (course);

-- `reports.delivered_at` now records when the owner marked a report as handled in the admin
-- screen (the daily issue that set it is gone).
