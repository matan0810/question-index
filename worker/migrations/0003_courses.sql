-- The courses, published by the exam loader (paperfetch, `scripts/publish-courses.ts`).
-- A course's document is kept in pieces, as a D1 statement is at most 100 KB; a publish
-- writes a new version beside the old one and switches `courses.version` last, so a reader
-- never sees half of one.

CREATE TABLE courses (
  id TEXT PRIMARY KEY,
  position INTEGER NOT NULL,
  -- JSON: what the home page shows (`CourseSummary`).
  summary TEXT NOT NULL,
  version TEXT NOT NULL,
  pieces INTEGER NOT NULL,
  -- SHA-256 of the whole document: its ETag.
  hash TEXT NOT NULL,
  updated_at INTEGER NOT NULL
);

CREATE TABLE course_pieces (
  course TEXT NOT NULL,
  version TEXT NOT NULL,
  n INTEGER NOT NULL,
  -- A slice of the document's JSON text, in order.
  text TEXT NOT NULL,
  PRIMARY KEY (course, version, n)
) WITHOUT ROWID;

-- The questions a report may name (`reportableKeys`), per version as well.
CREATE TABLE question_keys (
  course TEXT NOT NULL,
  version TEXT NOT NULL,
  key TEXT NOT NULL,
  PRIMARY KEY (course, version, key)
) WITHOUT ROWID;
