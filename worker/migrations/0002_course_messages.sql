-- A report may also be a message about a course ("כתבו לנו"): kind "message", with an empty question.
-- SQLite cannot change a CHECK in place, so the table is copied into a new one.

CREATE TABLE reports_v2 (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  course TEXT NOT NULL,
  question TEXT NOT NULL,
  kind TEXT NOT NULL CHECK (kind IN ('topic', 'wording', 'other', 'message')),
  text TEXT NOT NULL,
  created_at INTEGER NOT NULL,
  -- Set once the daily workflow has put the report in an issue.
  delivered_at INTEGER
);
INSERT INTO reports_v2 (id, course, question, kind, text, created_at, delivered_at)
  SELECT id, course, question, kind, text, created_at, delivered_at FROM reports;
DROP TABLE reports;
ALTER TABLE reports_v2 RENAME TO reports;
CREATE INDEX reports_new ON reports (delivered_at);
